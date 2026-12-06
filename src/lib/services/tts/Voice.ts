import type {TtsModelId} from "#lib/services/tts/models.ts";

export type VoiceGender = "female" | "male";

export interface Voice {
    name: string;
    code: string;
    gender: VoiceGender;
    languageCode: string;
    model: TtsModelId;
    default: boolean;
    favorite: boolean;
}
