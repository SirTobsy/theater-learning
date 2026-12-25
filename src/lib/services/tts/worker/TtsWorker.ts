import * as Comlink from 'comlink';
import type {TtsAudioModel} from '../models/TtsAudioModel.ts';
import type {TtsModelId} from "../models/catalog.ts";
import {isVoiceCodeFor, type VoiceCode} from "../voices/catalog.ts";

const factories: { [M in TtsModelId]: () => Promise<TtsAudioModel<M>> } = {
    'kokoro': async () => new (await import('../models/kokoro/KokoroAudioModel.ts')).KokoroAudioModel(),
    'speech-t5': async () => new (await import('../models/speech-t5/SpeechT5AudioModel.ts')).SpeechT5AudioModel(),
};

function guard<M extends TtsModelId>(id: M, model: TtsAudioModel<M>) {
    return {
        load: () => model.load(),
        generate(text: string, voiceCode: string) {
            if (!isVoiceCodeFor(id, voiceCode)) {
                throw new Error(`Voice '${voiceCode}' does not belong to model '${id}'`);
            }
            return model.generate(text, voiceCode);
        },
    };
}

class TtsWorkerApi {
    private model?: ReturnType<typeof guard>;

    async load<M extends TtsModelId>(id: M): Promise<void> {
        this.model = guard(id, await factories[id]());
        await this.model.load()
    }

    async generate(text: string, voiceCode: VoiceCode): Promise<{ audio: Float32Array; sampling_rate: number }> {
        if (!this.model) {
            throw new Error('Model not loaded');
        }
        return this.model.generate(text, voiceCode);
    }
}

Comlink.expose(new TtsWorkerApi());

export type { TtsWorkerApi };
