<!-- src/lib/components/SubmitButton.svelte -->
<script lang="ts">
  // Svelte 5: use $props() function for component props, with types
  let {
    loading = false,
    disabled = false,
    text,
    loadingText = 'Loading…',
    className = ''
  }: {
    loading?: boolean;
    disabled?: boolean;
    text: string;
    loadingText?: string;
    className?: string;
  } = $props();
</script>

<button
  type="submit"
  class={className + ' cursor-pointer w-full rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 font-bold text-white shadow-lg transition hover:from-blue-600 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-60'}
  disabled={disabled}
>
  {#if loading}
    {loadingText}
  {:else}
    {text}
  {/if}
</button>
