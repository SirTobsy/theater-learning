import { voicesFor, type VoiceCodeFor } from './voices/catalog.ts';
import type { TtsModelId } from './models/catalog.ts';
import type { Character } from './types.ts';

// Stage directions carry no characterId; the narrator speaks them
export const NARRATOR_ID = 'narrator';

// Models without an entry fall back to their first voice
const NARRATOR_VOICES: { [M in TtsModelId]?: VoiceCodeFor<M> } = {
    kokoro: 'am_michael'
};

export function createNarrator(model: TtsModelId): Character {
    return {
        id: NARRATOR_ID,
        name: 'Narrator',
        voiceCode: NARRATOR_VOICES[model] ?? voicesFor(model)[0].code,
        isUserCharacter: false
    };
}
