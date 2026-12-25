import type { TtsAudioModel } from '../ttsAudioModel.ts';
import {
    AutoTokenizer,
    SpeechT5ForTextToSpeech,
    SpeechT5HifiGan,
    Tensor,
    type PreTrainedTokenizer
} from '@huggingface/transformers';
import type {VoiceCodeFor} from "#lib/services/tts/voices.ts";
import CMUArcticVoiceResolver from "#lib/services/tts/speech-t5/cmuArctic/CMUArcticVoiceResolver.ts";

const MODEL_ID = 'Xenova/speecht5_tts';
const VOCODER_ID = 'Xenova/speecht5_hifigan';

// From the feature extractor config of Xenova/speecht5_tts (preprocessor_config.json)
const SAMPLING_RATE = 16000;

// Not using `pipeline('text-to-speech', ...)`: in @huggingface/transformers 4.3.1 it does not load the
// processor for this task, and without a processor the pipeline skips `generate_speech` and calls the
// plain model forward pass, which fails with "Missing the following inputs: speaker_embeddings, ...".
export class SpeechT5AudioModel implements TtsAudioModel<'speech-t5'> {
    private tokenizer: PreTrainedTokenizer | null = null;
    private model: SpeechT5ForTextToSpeech | null = null;
    private vocoder: SpeechT5HifiGan | null = null;

    async load(): Promise<void> {
        if (this.model) {
            console.log('Model already loaded');
            return;
        }

        [this.tokenizer, this.model, this.vocoder] = await Promise.all([
            AutoTokenizer.from_pretrained(MODEL_ID),
            // from_pretrained is typed as the base PreTrainedModel
            await SpeechT5ForTextToSpeech.from_pretrained(MODEL_ID, {dtype: 'fp16', device: 'webgpu'}) as Promise<SpeechT5ForTextToSpeech>,
            // the vocoder is only published as fp32 and q8
            SpeechT5HifiGan.from_pretrained(VOCODER_ID, {dtype: 'fp32'}),
        ]);
    }

    async generate(text: string, voiceCode: VoiceCodeFor<'speech-t5'>): Promise<{ audio: Float32Array; sampling_rate: number }> {
        if (!this.tokenizer || !this.model || !this.vocoder) {
            throw new Error('Synthesizer not loaded. Call load() first.');
        }

        let timeout: ReturnType<typeof setTimeout>;

        try {
            console.log('Generating audio for:', text);

            const embedding = await CMUArcticVoiceResolver.resolve(voiceCode);
            const speaker_embeddings = new Tensor('float32', embedding, [1, embedding.length]);
            const {input_ids} = this.tokenizer(text);

            // Add timeout protection
            const timeoutPromise = new Promise<never>((_, reject) => {
                timeout = setTimeout(() => reject(new Error('Speech synthesis timeout')), 90 * 1000);
            });

            const synthesisPromise = this.model.generate_speech(input_ids, speaker_embeddings, {vocoder: this.vocoder});

            const {waveform} = await Promise.race([synthesisPromise, timeoutPromise]);
            if (!waveform) throw new Error('Speech synthesis returned no waveform');
            return {audio: waveform.data as Float32Array, sampling_rate: SAMPLING_RATE};
        } catch (error) {
            console.error('Error during speech synthesis:', error);
            throw error;
        } finally {
            clearTimeout(timeout!);
        }
    }
}
