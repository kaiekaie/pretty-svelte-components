<script lang="ts">
  import SubmitButton from '$lib/components/SubmitButton.svelte';
  import TextInput from '$lib/components/TextInput.svelte';
  import { isEmail, passwordOk, passwordRules } from '$lib/validation';

  let form = $state({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  let tName = $state(false);
  let tEmail = $state(false);
  let tPassword = $state(false);
  let tConfirm = $state(false);
  let submitting = $state(false);
  let serverError = $state<string | null>(null);
  let successMsg = $state<string | null>(null);

  const passOk = $derived(passwordOk(form.password));

  const nameErr = $derived(!tName ? null : (form.name.trim() ? null : 'Name is required'));
  const emailErr = $derived(!tEmail ? null : (form.email ? (isEmail(form.email) ? null : 'Enter a valid email') : 'Email is required'));
  const passwordErr = $derived(!tPassword ? null : (form.password ? (passOk ? null : 'Password doesn’t meet the rules below') : 'Password is required'));
  const confirmErr = $derived( !tConfirm ? null : (form.confirm ? (form.confirm === form.password ? null : 'Passwords do not match') : 'Please confirm your password'));

  const formValid = $derived(form.name.trim().length > 0 && isEmail(form.email) && passOk && form.confirm === form.password);
  const hints = $derived( ({
    minLen:  passwordRules.minLen(form.password),
    lower:   passwordRules.lower(form.password),
    upper:   passwordRules.upper(form.password),
    digit:   passwordRules.digit(form.password),
    symbol:  passwordRules.symbol(form.password),
    match:   form.confirm === form.password && form.confirm.length > 0
  }));

  async function onSubmit(e: SubmitEvent) {
    e.preventDefault();
    serverError = null;
    successMsg = null;
    tName = tEmail = tPassword = tConfirm = true;
    if (!formValid) return;

    submitting = true;
    try {
      // Replace with your backend call
      await new Promise((r) => setTimeout(r, 700));
      successMsg = `Account created for ${form.name}`;
    } catch (err: unknown) {
      serverError = err instanceof Error ? err.message : 'Registration failed';
    } finally {
      submitting = false;
    }
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">
  <form class="w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl ring-1 ring-green-200 backdrop-blur-lg" onsubmit={onSubmit} novalidate>
    <h1 class="mb-8 text-3xl font-extrabold text-green-700 text-center tracking-tight">Create Account</h1>

    {#if serverError}
      <div class="mb-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700 shadow">{serverError}</div>
    {/if}
    {#if successMsg}
      <div class="mb-4 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700 shadow">{successMsg}</div>
    {/if}

    <TextInput
      id="name"
      type="text"
      label="Name"
      bind:value={form.name}
      placeholder="John Doe"
      autocomplete="name"
      error={nameErr}
      touched={tName}
      ariaDescribedby="name-error"
      onBlur={() => (tName = true)}
      className="mb-1"
      inputClass="mb-4"
    />

    <TextInput
      id="email"
      type="email"
      label="Email"
      bind:value={form.email}
      placeholder="you@example.com"
      autocomplete="email"
      error={emailErr}
      touched={tEmail}
      ariaDescribedby="email-error"
      onBlur={() => (tEmail = true)}
      className="mt-4 mb-1"
      inputClass="mb-4"
    />

    <TextInput
      id="password"
      type="password"
      label="Password"
      bind:value={form.password}
      placeholder="••••••••"
      autocomplete="new-password"
      error={passwordErr}
      touched={tPassword}
      ariaDescribedby="password-error password-hints"
      onBlur={() => (tPassword = true)}
      className="mt-4 mb-1"
      inputClass="mb-4"
    />

    <TextInput
      id="confirm"
      type="password"
      label="Confirm Password"
      bind:value={form.confirm}
      placeholder="••••••••"
      autocomplete="new-password"
      error={confirmErr}
      touched={tConfirm}
      ariaDescribedby="confirm-error"
      onBlur={() => (tConfirm = true)}
      className="mt-4 mb-1"
      inputClass="mb-4"
    />

    <div id="password-hints" class="mt-4 rounded-lg bg-green-50/80 p-4 text-sm shadow-inner">
      <p class="mb-2 font-semibold text-green-700">Password must include:</p>
      <ul class="space-y-1">
        <li class={hints.minLen  ? 'text-green-700 font-semibold' : 'text-gray-400'}>• 8+ characters</li>
        <li class={hints.lower   ? 'text-green-700 font-semibold' : 'text-gray-400'}>• Lowercase letter</li>
        <li class={hints.upper   ? 'text-green-700 font-semibold' : 'text-gray-400'}>• Uppercase letter</li>
        <li class={hints.digit   ? 'text-green-700 font-semibold' : 'text-gray-400'}>• Number</li>
        <li class={hints.symbol  ? 'text-green-700 font-semibold' : 'text-gray-400'}>• Symbol</li>
        <li class={hints.match   ? 'text-green-700 font-semibold' : 'text-gray-400'}>• Matches confirmation</li>
      </ul>
    </div>

    <SubmitButton
      loading={submitting}
      disabled={!formValid || submitting}
      text="Create account"
      loadingText="Creating…"
      className="mt-8"
    />

    <p class="mt-6 text-center text-sm text-gray-600">
      Already have an account?
      <a href="/login" class="text-green-700 underline-offset-2 hover:underline font-semibold">Login</a>
    </p>
  </form>
</div>