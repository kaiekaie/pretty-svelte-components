// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import TextInput from './TextInput.svelte';

afterEach(() => {
	cleanup();
});

test('TextInput renders an input element', () => {
	render(TextInput, { props: { id: 'test', label: 'Test Label' } });
	const input = screen.getByRole('textbox');
	expect(input).toBeInTheDocument();
});

test('TextInput accepts a value', async () => {
	render(TextInput, { props: { id: 'test', label: 'Test Label', value: '' } });
	const input = screen.getByRole('textbox') as HTMLInputElement;
	await userEvent.clear(input);
	await userEvent.type(input, 'hello');
	expect(input.value).toBe('hello');
});
