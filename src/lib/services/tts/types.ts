import type { TtsModelId } from './models/catalog.ts';
import type { VoiceCode } from './voices/catalog.ts';

export interface TtsSettings {
    model: TtsModelId;
    readOwnLines: boolean;
    beepOnOwnLines: boolean;
    readNarratorLines: boolean;
    pauseDuration: number;
    volume: number;
}

export interface Character {
    id: string;
    name: string;
    voiceCode: VoiceCode;
    isUserCharacter: boolean;
}

export interface ScriptLine {
    id: string;
    characterId: string;
    text: string;
    type: 'dialogue' | 'stage-direction' | 'scene-break';
    isUserLine?: boolean;
}
