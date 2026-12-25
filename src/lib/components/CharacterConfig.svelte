<script lang="ts">
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib/components/ui/select/index.js';
	import { Checkbox } from '#lib/components/ui/checkbox/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import UserIcon from '@lucide/svelte/icons/user';
	import UsersIcon from '@lucide/svelte/icons/users';
	import PlayIcon from '@lucide/svelte/icons/play';
	import MarsIcon from '@lucide/svelte/icons/mars';
	import VenusIcon from '@lucide/svelte/icons/venus';
    import { isVoiceCodeFor, voicesFor } from '#lib/services/tts/voices/catalog.ts';
	import { ttsService } from '#lib/services/tts/TtsService.ts';
	import type { Character, ScriptLine, TtsSettings } from '#lib/services/tts/types.ts';
	import { toast } from 'svelte-sonner';
	import { TTS_MODELS, isTtsModelId } from '#lib/services/tts/models/catalog.ts';
	import { createNarrator, NARRATOR_ID } from '#lib/services/tts/narrator.ts';

	let {
		characters,
		script,
		settings,
		onCharactersChange,
		onSettingsChange
	}: {
		characters: Character[];
		script: ScriptLine[];
		settings: TtsSettings;
		onCharactersChange: (characters: Character[]) => void;
		onSettingsChange: (settings: TtsSettings) => void;
	} = $props();

	const modelItems = TTS_MODELS.map((model) => ({ value: model.id, label: model.name }));
	// Favorites first; the sort is stable, so each group keeps its original order
	const voicesForModel = $derived(sortedVoicesFor(settings.model));
	// Bits UI needs the labels up front: SelectItems only mount once the dropdown opens
	const voiceItems = $derived(voicesForModel.map((voice) => ({ value: voice.code, label: voice.name })));

	let previewingCharacter = $state<string | null>(null);

	function sortedVoicesFor(model: TtsSettings['model']) {
		return voicesFor(model).sort((a, b) => Number(b.favorite) - Number(a.favorite));
	}

	// Extract unique characters from script
	const scriptCharacters = $derived.by(() => {
		const characterIds = script
			.filter((line) => line.type === 'dialogue')
			.map((line) => line.characterId);
		if (script.some((line) => line.type === 'stage-direction')) {
			characterIds.push(NARRATOR_ID);
		}
		return Array.from(new Set(characterIds));
	});

	// Ensure all script characters are in the characters array
	$effect(() => {
		const missingCharacters = scriptCharacters.filter(
			(charId) => !characters.find((c) => c.id === charId)
		);

		if (missingCharacters.length > 0) {
			const newCharacters = missingCharacters.map((charId, index) =>
				charId === NARRATOR_ID
					? createNarrator(settings.model)
					: {
							id: charId,
							name: charId.replace(/[-_]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
							voiceCode: voicesForModel[index % voicesForModel.length].code,
							isUserCharacter: false
						}
			);

			onCharactersChange([...characters, ...newCharacters]);
		}
	});

	function updateCharacter(characterId: string, updates: Partial<Character>) {
		const updatedCharacters = characters.map((char) =>
			char.id === characterId ? { ...char, ...updates } : char
		);
		onCharactersChange(updatedCharacters);
	}

	function changeModel(modelId: string) {
		if (!isTtsModelId(modelId)) return;

		// Voices belong to one model, so replace the ones the new model doesn't have
		onCharactersChange(
			characters.map((c, index) =>
				isVoiceCodeFor(modelId, c.voiceCode)
					? c
					: { ...c, voiceCode: assignedVoiceCode(modelId, c.id, index) }
			)
		);
		onSettingsChange({ ...settings, model: modelId });
	}

	// The narrator has its own default; everyone else cycles through the voices
	function assignedVoiceCode(model: TtsSettings['model'], characterId: string, index: number) {
		if (characterId === NARRATOR_ID) return createNarrator(model).voiceCode;
		const voices = sortedVoicesFor(model);
		return voices[index % voices.length].code;
	}

	async function previewVoice(characterId: string) {
		const character = characters.find((c) => c.id === characterId);
		if (!character) return;

		try {
			previewingCharacter = characterId;
			const sampleText = `Hello, I am ${character.name}. This is how I sound with this voice setting.`;

			// The selected model may not be loaded yet; this is a no-op if it is
			await ttsService.initialize(settings);
			await ttsService.speak(sampleText, character, {
				model: settings.model,
				readOwnLines: true,
				beepOnOwnLines: false,
				readNarratorLines: true,
				pauseDuration: 1.0,
				volume: 0.8
			});
		} catch (error) {
			toast.error('Preview Failed', {
				description: 'Unable to preview voice. Make sure TTS is initialized.'
			});
		} finally {
			previewingCharacter = null;
		}
	}

	function getCharacterLines(characterId: string): number {
		return script.filter(
			(line) =>
				(line.type === 'dialogue' && line.characterId === characterId) ||
				(line.type === 'stage-direction' && characterId === NARRATOR_ID)
		).length;
	}

	// The narrator is listed first
	const sortedCharacters = $derived(
		[...characters].sort((a, b) => Number(b.id === NARRATOR_ID) - Number(a.id === NARRATOR_ID))
	);

	const userCharacters = $derived(characters.filter((c) => c.isUserCharacter));
</script>

<div class="w-full max-w-4xl mx-auto p-6">
	<Card class="bg-card border-border">
		<CardHeader>
			<CardTitle class="font-theatrical text-2xl text-accent flex items-center">
				<UsersIcon class="w-6 h-6 mr-2" />
				Character Configuration
			</CardTitle>
			<CardDescription>Assign voices to characters and select your own roles</CardDescription>
		</CardHeader>

		<CardContent class="space-y-6">
			<!-- Model Selection -->
			<div class="space-y-3">
				<Label class="text-base font-medium">TTS Model</Label>
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
					<Select type="single" items={modelItems} value={settings.model} onValueChange={changeModel}>
						<SelectTrigger>
							<SelectValue placeholder="Select Model" />
						</SelectTrigger>
						<SelectContent>
							{#each TTS_MODELS as model (model.id)}
								<SelectItem value={model.id} label={model.name} />
							{/each}
						</SelectContent>
					</Select>
				</div>
			</div>

			<!-- User Roles Summary -->
			{#if userCharacters.length > 0}
				<div class="p-4 bg-accent/10 rounded-lg border border-accent/20">
					<h3 class="font-medium mb-2 flex items-center text-accent">
						<UserIcon class="w-4 h-4 mr-2" />
						Your Roles ({userCharacters.length})
					</h3>
					<div class="flex flex-wrap gap-2">
						{#each userCharacters as char (char.id)}
							<Badge variant="secondary" class="bg-accent/20 text-accent">
								{char.name}
							</Badge>
						{/each}
					</div>
				</div>
			{/if}

			<!-- Character List -->
			<div class="space-y-4">
				{#each sortedCharacters as character (character.id)}
					<Card class="p-4 bg-secondary/50">
						<div class="flex items-center justify-between flex-wrap gap-4">
							<div class="flex items-center space-x-4 min-w-0 flex-1">
								<div class="flex items-center space-x-2">
									{#if character.id === NARRATOR_ID}
										<!-- Not selectable as a user role; keeps the names aligned -->
										<div class="size-4 shrink-0" aria-hidden="true"></div>
									{:else}
										<Checkbox
											checked={character.isUserCharacter}
											onCheckedChange={(checked: boolean) =>
												updateCharacter(character.id, { isUserCharacter: !!checked })}
										/>
									{/if}
									<div class="min-w-0">
										<h3 class="font-medium text-foreground truncate">
											{character.name}
										</h3>
										<p class="text-sm text-muted-foreground">
											{getCharacterLines(character.id)} lines
										</p>
									</div>
								</div>
							</div>

							<div class="flex items-center space-x-3">
								<div class="min-w-[200px]">
									<Select
										type="single"
										items={voiceItems}
										value={character.voiceCode}
										onValueChange={(voiceId: string) => {
											if (isVoiceCodeFor(settings.model, voiceId))
												updateCharacter(character.id, { voiceCode: voiceId });
										}}
									>
										<SelectTrigger>
											<SelectValue placeholder="Select voice" />
										</SelectTrigger>
										<SelectContent>
											{#each voicesForModel as voice (voice.code)}
												<SelectItem
														value={voice.code}
														label={voice.name}
														icon={voice.gender === 'male' ? MarsIcon : VenusIcon}
														iconLabel={voice.gender}
														class={voice.favorite ? 'bg-accent/10 font-medium' : undefined}
													/>
											{/each}
										</SelectContent>
									</Select>
								</div>

								<Button
									variant="outline"
									size="sm"
									onclick={() => previewVoice(character.id)}
									disabled={previewingCharacter === character.id}
								>
									<PlayIcon class="w-4 h-4 mr-1" />
									{previewingCharacter === character.id ? 'Playing...' : 'Preview'}
								</Button>
							</div>
						</div>
					</Card>
				{/each}
			</div>

			{#if characters.length === 0}
				<div class="text-center py-8 text-muted-foreground">
					<UsersIcon class="w-12 h-12 mx-auto mb-4 opacity-50" />
					<p class="text-lg">No characters found</p>
					<p class="text-sm mt-2">Load a script to see available characters</p>
				</div>
			{/if}

			<!-- Quick Actions -->
			{#if characters.length > 0}
				<div class="flex flex-wrap gap-2 pt-4 border-t border-border">
					<Button
						variant="outline"
						size="sm"
						onclick={() => {
							const updated = characters.map((c) => ({ ...c, isUserCharacter: false }));
							onCharactersChange(updated);
						}}
					>
						Clear All User Roles
					</Button>

					<Button
						variant="outline"
						size="sm"
						onclick={() => {
							const updated = characters.map((c, index) => ({
								...c,
								voiceCode: assignedVoiceCode(settings.model, c.id, index)
							}));
							onCharactersChange(updated);
						}}
					>
						Auto-Assign Voices
					</Button>
				</div>
			{/if}
		</CardContent>
	</Card>
</div>
