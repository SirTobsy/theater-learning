import type {VoiceCodeFor} from "#lib/services/tts/voices.ts";

export type CMUArcticVoiceCode = VoiceCodeFor<'speech-t5'>;

const EMBEDDING_SIZE = 512;

type EmbeddingModule = { default: readonly number[] };

// One lazily imported module per voice, so only the voices that are actually used end up being downloaded.
// Being a `Record`, a voice added to ../voices.ts without an embedding fails type checking.
const EMBEDDINGS: Record<CMUArcticVoiceCode, () => Promise<EmbeddingModule>> = {
    "cmu-arctic/cmu_us_bdl_arctic-wav-arctic_a0009": () => import("./embeddings/bdl_a0009.ts"),
    "cmu-arctic/cmu_us_slt_arctic-wav-arctic_a0508": () => import("./embeddings/slt_a0508.ts"),
    "cmu-arctic/cmu_us_rms_arctic-wav-arctic_b0353": () => import("./embeddings/rms_b0353.ts"),
    "cmu-arctic/cmu_us_clb_arctic-wav-arctic_a0144": () => import("./embeddings/clb_a0144.ts"),
    "cmu-arctic/cmu_us_ksp_arctic-wav-arctic_b0087": () => import("./embeddings/ksp_b0087.ts"),
};

/**
 * Resolves the SpeechT5 speaker embedding (x-vector) of a CMU ARCTIC voice.
 * The embeddings are bundled with the app, so resolving never touches the network.
 */
class CMUArcticVoiceResolver {
    private cache = new Map<CMUArcticVoiceCode, Float32Array>();

    async resolve(voiceCode: CMUArcticVoiceCode): Promise<Float32Array> {
        const cached = this.cache.get(voiceCode);
        if (cached) return cached;

        const load = EMBEDDINGS[voiceCode];
        if (!load) throw new Error(`No speaker embedding available for voice '${voiceCode}'`);

        const {default: values} = await load();

        if (values.length !== EMBEDDING_SIZE) {
            throw new Error(
                `Speaker embedding of '${voiceCode}' has size ${values.length}, expected ${EMBEDDING_SIZE}`
            );
        }
        if (values.every((value) => value === 0)) {
            throw new Error(`Speaker embedding of '${voiceCode}' is still a placeholder`);
        }

        const embedding = Float32Array.from(values);
        this.cache.set(voiceCode, embedding);
        return embedding;
    }
}

export default new CMUArcticVoiceResolver();
