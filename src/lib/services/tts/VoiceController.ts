import type {VoiceCode} from "#lib/services/tts/voices.ts";
import HuggingfaceClient from "#lib/services/huggingface/HuggingfaceClient.ts";

enum Source {
    CMU_ARCTIC = 'cmu-arctic',
}

const HF_DATASETS_SERVER = 'https://datasets-server.huggingface.co';

const CMU_ARCTIC_DATASET = {
    dataset: 'Matthijs/cmu-arctic-xvectors',
    config: 'default',
    split: 'validation',
    embeddingSize: 512,
} as const;

class VoiceController {

    private embeddingCache = new Map<string, Promise<Float32Array>>();

    async resolveVoiceEmbedding(id: VoiceCode): Promise<Float32Array> {
        // voiceCode is unique and contains both the source and the voice id
        // <source-id>/<voice-id>

        const [source, voiceId] = id.split('/');

        if (!Object.values(Source).includes(source as Source)) throw new Error(
            `Voice source ${source} not supported`
        )

        switch (source as Source) {
            case Source.CMU_ARCTIC:
                return await this.cached(id, () => this.fetchCMUArcticEmbedding(voiceId));
        }
    }

    private cached(key: string, load: () => Promise<Float32Array>): Promise<Float32Array> {
        let embedding = this.embeddingCache.get(key);
        if (!embedding) {
            embedding = load();
            // don't cache failures, so a later call can retry
            embedding.catch(() => this.embeddingCache.delete(key));
            this.embeddingCache.set(key, embedding);
        }
        return embedding;
    }

    /**
     * Fetches the x-vector speaker embedding for a CMU ARCTIC utterance
     * (e.g. `cmu_us_bdl_arctic-wav-arctic_a0009`) via the Hugging Face datasets-server filter API.
     */
    private async fetchCMUArcticEmbedding(voiceId: string): Promise<Float32Array> {
        const {dataset, config, split, embeddingSize} = CMU_ARCTIC_DATASET;

        const url = new URL(`${HF_DATASETS_SERVER}/filter`);
        url.searchParams.set('dataset', dataset);
        url.searchParams.set('config', config);
        url.searchParams.set('split', split);
        // SQL-like: column names in double quotes, string literals in single quotes
        url.searchParams.set('where', `"filename"='${voiceId.replaceAll("'", "''")}'`);
        url.searchParams.set('length', '1');

        const data = await HuggingfaceClient.fetchFilter(url);

        const xvector = data.rows?.[0]?.row?.xvector;
        if (!xvector) {
            throw new Error(`CMU ARCTIC voice '${voiceId}' not found in ${dataset}`);
        }
        if (xvector.length !== embeddingSize) {
            throw new Error(
                `CMU ARCTIC voice '${voiceId}' has an embedding of size ${xvector.length}, expected ${embeddingSize}`
            );
        }

        return Float32Array.from(xvector);
    }

}

export default new VoiceController();
