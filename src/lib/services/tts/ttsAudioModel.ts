import type {VoiceCodeFor} from "#lib/services/tts/voices.ts";
import type {TtsModelId} from "#lib/services/tts/models.ts";

export interface TtsAudioModel<M extends TtsModelId> {
    load(): Promise<void>;
    generate(text: string, voiceCode: VoiceCodeFor<M>): Promise<{ audio: Float32Array; sampling_rate: number }>;
}
