import { voicesFor } from './voices';
import type { TtsModelId } from './models';
import type { Character } from './TtsService';

// Stage directions carry no characterId; the narrator speaks them
export const NARRATOR_ID = 'narrator';

export function createNarrator(model: TtsModelId): Character {
    return {
        id: NARRATOR_ID,
        name: 'Narrator',
        voiceCode: voicesFor(model)[0].code,
        isUserCharacter: false
    };
}
