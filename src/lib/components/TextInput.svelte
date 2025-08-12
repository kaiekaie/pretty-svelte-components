<!-- src/lib/components/TextInput.svelte -->
<script lang="ts">
	import type { FullAutoFill } from "svelte/elements";
	import EyeClosed from "./icons/EyeClosed.svelte";
	import EyeOpen from "./icons/EyeOpen.svelte";

  // Svelte 5: use $props() for component props, with types and $bindable for two-way binding
  let {
    id,
    type = 'text',
    label,
    value = $bindable<string>(''),
    placeholder = '',
    autocomplete = '',
    error = null,
    touched = false,
    ariaDescribedby = '',
    onBlur = () => {},
    className = '',
    inputClass = ''
  }: {
    id: string;
    type?: string;
    label: string;
    value?: string;
    placeholder?: string;
    autocomplete?: FullAutoFill;
    error?: string | null;
    touched?: boolean;
    ariaDescribedby?: string;
    onBlur?: () => void;
    className?: string;
    inputClass?: string;
  } = $props();

  let showPassword = $state(false);
</script>

<label for={id} class={`${className} block text-sm font-semibold text-gray-700 mb-1`}>{label}</label>
<div class="relative">
  <input
    id={id}
    type={type === 'password' && showPassword ? 'text' : type}
    bind:value
    onblur={onBlur}
    aria-invalid={!!error}
    aria-describedby={ariaDescribedby}
    class={`${inputClass} w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 bg-gray-50 text-gray-800 placeholder-gray-400 transition pr-10`}
    placeholder={placeholder}
    autocomplete={autocomplete}
  />
  {#if type === 'password'}
    <button
      type="button"
      tabindex="-1"
      class="absolute right-3 top-[41%] cursor-pointer -translate-y-1/2 text-gray-400 hover:text-gray-700 focus:outline-none"
      onmousedown={() => (showPassword = true)}
      onmouseup={() => (showPassword = false)}
      onmouseleave={() => (showPassword = false)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}>
      {#if showPassword}
        <EyeOpen />
      {:else}
        <EyeClosed />
      {/if}
    </button>
  {/if}
</div>
{#if error && touched}
  <p id={ariaDescribedby} class="mt-1 text-sm text-red-600" role="alert">{error}</p>
{/if}
