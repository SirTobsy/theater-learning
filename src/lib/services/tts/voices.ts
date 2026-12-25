import type {Voice} from "#lib/services/tts/Voice.ts";
import type {TtsModelId} from "#lib/services/tts/models.ts";
import {KOKORO_VOICES} from "#lib/services/tts/kokoro/voices.ts";
import {SPEECH_T5_VOICES} from "#lib/services/tts/speech-t5/voices.ts";

// The voices of each model live in that model's folder; this is the joined list
export const VOICES = [
    ...KOKORO_VOICES,
    ...SPEECH_T5_VOICES
] as const satisfies readonly Voice[];

type VoiceEntry = (typeof VOICES)[number];
type VoiceFor<M extends TtsModelId> = Extract<VoiceEntry, {model: M}>;
export type VoiceCodeFor<M extends TtsModelId> = VoiceFor<M>["code"];
export type VoiceCode = VoiceCodeFor<TtsModelId>;

export function isVoiceCodeFor<M extends TtsModelId>(model: M, code: string): code is VoiceCodeFor<M> {
    return VOICES.some((v) => v.model === model && v.code === code);
}

export function voicesFor<M extends TtsModelId>(model: M): VoiceFor<M>[] {
    return VOICES.filter((v): v is VoiceFor<M> => v.model === model);
}