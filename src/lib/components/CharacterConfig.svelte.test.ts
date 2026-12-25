import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import CharacterConfig from './CharacterConfig.svelte';
import type { Character, ScriptLine, TtsSettings } from '#lib/services/tts/types.ts';
import { isVoiceCodeFor } from '#lib/services/tts/voices/catalog.ts';

// The real service starts a Web Worker, which jsdom doesn't provide
vi.mock('#lib/services/tts/TtsService.ts', () => ({
	ttsService: { initialize: vi.fn(), speak: vi.fn() }
}));

const settings: TtsSettings = {
	model: 'kokoro',
	readOwnLines: false,
	beepOnOwnLines: true,
	readNarratorLines: true,
	pauseDuration: 2,
	volume: 0.8
};

function renderConfig(characters: Character[] = [], script: ScriptLine[] = []) {
	const onCharactersChange = vi.fn();
	const onSettingsChange = vi.fn();
	render(CharacterConfig, {
		characters,
		script,
		settings,
		onCharactersChange,
		onSettingsChange
	});
	return { onCharactersChange, onSettingsChange };
}

// bits-ui opens on pointerdown with a mouse pointerType, which jsdom doesn't
// provide, so open the listbox via the keyboard. The floating wrapper stays
// visibility:hidden (no layout in jsdom), so options can't be found by role.
async function chooseSpeechT5() {
	const user = userEvent.setup();
	const [modelSelect] = screen.getAllByRole('combobox'); // model first, then one per character
	modelSelect.focus();
	await user.keyboard('{ArrowDown}');
	await user.click(await screen.findByText('SpeechT5'));
}

describe('CharacterConfig model selection', () => {
	it('shows the currently selected model', () => {
		renderConfig();

		expect(screen.getByRole('combobox')).toHaveTextContent('Kokoro');
	});

	it('reports the newly chosen model while keeping all other settings', async () => {
		const { onSettingsChange } = renderConfig();

		await chooseSpeechT5();

		expect(onSettingsChange).toHaveBeenCalledWith({ ...settings, model: 'speech-t5' });
	});

	it('gives characters voices that belong to the newly chosen model', async () => {
		const { onCharactersChange } = renderConfig([
			{ id: 'john', name: 'John', voiceCode: 'am_adam', isUserCharacter: false },
			{ id: 'mary', name: 'Mary', voiceCode: 'af_heart', isUserCharacter: true }
		]);

		await chooseSpeechT5();

		const updated = onCharactersChange.mock.calls[0][0] as Character[];
		expect(updated.map((c) => isVoiceCodeFor('speech-t5', c.voiceCode))).toEqual([true, true]);
		expect(updated.map((c) => c.isUserCharacter)).toEqual([false, true]);
	});
});

describe('CharacterConfig narrator', () => {
	const john: Character = { id: 'john', name: 'John', voiceCode: 'am_adam', isUserCharacter: false };
	const dialogue: ScriptLine = { id: 'l1', characterId: 'john', text: 'Hello.', type: 'dialogue' };
	const direction: ScriptLine = {
		id: 'l2',
		characterId: '',
		text: 'He sits.',
		type: 'stage-direction'
	};

	it('adds a narrator when the script has stage directions', () => {
		const { onCharactersChange } = renderConfig([john], [dialogue, direction]);

		expect(onCharactersChange).toHaveBeenCalledWith([
			john,
			expect.objectContaining({ id: 'narrator', name: 'Narrator', isUserCharacter: false })
		]);
	});

	it('adds no narrator when the script has no stage directions', () => {
		const { onCharactersChange } = renderConfig([john], [dialogue]);

		expect(onCharactersChange).not.toHaveBeenCalled();
	});

	it('lists the narrator first and offers no user role for it', () => {
		const narrator: Character = { ...john, id: 'narrator', name: 'Narrator' };

		renderConfig([john, narrator], [dialogue, direction]);

		const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.trim());
		expect(names).toEqual(['Narrator', 'John']);
		expect(screen.getAllByRole('checkbox')).toHaveLength(1); // John only
	});

	it('counts the stage directions as the narrator lines', () => {
		const narrator: Character = { ...john, id: 'narrator', name: 'Narrator' };

		renderConfig([narrator], [direction, { ...direction, id: 'l3' }]);

		expect(screen.getByText('2 lines')).toBeInTheDocument();
	});
});
