import type {VoiceCodeFor} from "../voices/catalog.ts";
import type {TtsModelId} from "./catalog.ts";

export interface TtsAudioModel<M extends TtsModelId> {
    load(): Promise<void>;
    generate(text: string, voiceCode: VoiceCodeFor<M>): Promise<{ audio: Float32Array; sampling_rate: number }>;
}
