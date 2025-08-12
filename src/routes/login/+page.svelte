<script lang="ts">
  import { goto } from '$app/navigation';
  import SubmitButton from '$lib/components/SubmitButton.svelte';
  import TextInput from '$lib/components/TextInput.svelte';
  import { isEmail, passwordOk } from '$lib/validation';

  let form = $state({
    email: '',
    password: ''
  });

  let touchedEmail = $state(false);
  let touchedPassword = $state(false);
  let submitting = $state(false);
  let serverError = $state<string | null>(null);
  let successMsg = $state<string | null>(null);

  function passOk(v: string): boolean { return passwordOk(v); }

  const emailErr = $derived<string | null>(
    !touchedEmail ? null : (form.email ? (isEmail(form.email) ? null : 'Enter a valid email') : 'Email is required')
  );
  const passwordErr = $derived<string | null>(
    !touchedPassword ? null : (form.password ? (passOk(form.password) ? null : 'Minimum 8 characters') : 'Password is required')
  );
  const formValid = $derived<boolean>( isEmail(form.email) && passOk(form.password));

  async function onSubmit(e: SubmitEvent) {
    e.preventDefault();
    serverError = null;
    successMsg = null;
    touchedEmail = true; touchedPassword = true;
    if (!formValid) return;

    submitting = true;
    try {
      // Replace with your backend call
      await new Promise((r) => setTimeout(r, 600));
      successMsg = `Welcome back, ${form.email}!`;
      await new Promise((r) => setTimeout(r, 800)); // brief success message
      goto('/');
    } catch (err: unknown) {
      serverError = err instanceof Error ? err.message : 'Login failed';
    } finally {
      submitting = false;
    }
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
  <form class="w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl ring-1 ring-blue-200 backdrop-blur-lg" onsubmit={onSubmit} novalidate>
    <h1 class="mb-8 text-3xl font-extrabold text-blue-700 text-center tracking-tight">Login</h1>

    {#if serverError}
      <div class="mb-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700 shadow">{serverError}</div>
    {/if}
    {#if successMsg}
      <div class="mb-4 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700 shadow">{successMsg}</div>
    {/if}

    <TextInput
      id="email"
      type="email"
      label="Email"
      bind:value={form.email}
      placeholder="you@example.com"
      autocomplete="email"
      error={emailErr}
      touched={touchedEmail}
      ariaDescribedby="email-error"
      onBlur={() => (touchedEmail = true)}
      className="mb-1"
      inputClass="mb-4"
    />

    <TextInput
      id="password"
      type="password"
      label="Password"
      bind:value={form.password}
      placeholder="••••••••"
      autocomplete="current-password"
      error={passwordErr}
      touched={touchedPassword}
      ariaDescribedby="password-error"
      onBlur={() => (touchedPassword = true)}
      className="mt-4 mb-1"
      inputClass="mb-4"
    />

    <SubmitButton
      loading={submitting}
      disabled={!formValid || submitting}
      text="Login"
      loadingText="Signing in…"
      className="mt-8"
    />

    <p class="mt-6 text-center text-sm text-gray-600">
      Don’t have an account?
      <a href="/register" class="text-blue-700 underline-offset-2 hover:underline font-semibold">Register</a>
    </p>
  </form>
</div>