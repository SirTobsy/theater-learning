import type {Voice} from "#lib/services/tts/Voice.ts";
import type {TtsModelId} from "#lib/services/tts/models.ts";

// # Sources
// Kokoro: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
// SpeechT5: TODO
export const VOICES = [
    {
        name: "Heart",
        code: "af_heart",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: true,
        favorite: true
    },
    {
        name: "Alloy",
        code: "af_alloy",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Aoede",
        code: "af_aoede",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Bella",
        code: "af_bella",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Jessica",
        code: "af_jessica",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Kore",
        code: "af_kore",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Nicole",
        code: "af_nicole",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Nova",
        code: "af_nova",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: true
    },
    {
        name: "River",
        code: "af_river",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Sarah",
        code: "af_sarah",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Sky",
        code: "af_sky",
        gender: "female",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: true
    },
    {
        name: "Adam",
        code: "am_adam",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: true
    },
    {
        name: "Echo",
        code: "am_echo",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Eric",
        code: "am_eric",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: true
    },
    {
        name: "Fenrir",
        code: "am_fenrir",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Liam",
        code: "am_liam",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Michael",
        code: "am_michael",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Onyx",
        code: "am_onyx",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Puck",
        code: "am_puck",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Santa",
        code: "am_santa",
        gender: "male",
        languageCode: "en-us",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Alice",
        code: "bf_alice",
        gender: "female",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Emma",
        code: "bf_emma",
        gender: "female",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Isabella",
        code: "bf_isabella",
        gender: "female",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Lily",
        code: "bf_lily",
        gender: "female",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Daniel",
        code: "bm_daniel",
        gender: "male",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: true
    },
    {
        name: "Fable",
        code: "bm_fable",
        gender: "male",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "George",
        code: "bm_george",
        gender: "male",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "Lewis",
        code: "bm_lewis",
        gender: "male",
        languageCode: "en-gb",
        model: "kokoro",
        default: false,
        favorite: false
    },
    {
        name: "BDL-a0009",
        code: "cmu-arctic/cmu_us_bdl_arctic-wav-arctic_a0009",
        gender: "male",
        languageCode: "en-us",
        model: "speech-t5",
        default: false,
        favorite: false
    },
    {
        name: "SLT-a0508",
        code: "cmu-arctic/cmu_us_slt_arctic-wav-arctic_a0508",
        gender: "female",
        languageCode: "en-us",
        model: "speech-t5",
        default: true,
        favorite: false
    },
    {
        name: "RMS-b0353",
        code: "cmu-arctic/cmu_us_rms_arctic-wav-arctic_b0353",
        gender: "male",
        languageCode: "en-us",
        model: "speech-t5",
        default: false,
        favorite: false
    },
    {
        name: "CLB-a0144",
        code: "cmu-arctic/cmu_us_clb_arctic-wav-arctic_a0144",
        gender: "female",
        languageCode: "en-us",
        model: "speech-t5",
        default: false,
        favorite: false
    },
    {
        name: "KSP-b0087",
        code: "cmu-arctic/cmu_us_ksp_arctic-wav-arctic_b0087",
        gender: "male",
        languageCode: "en-in",
        model: "speech-t5",
        default: false,
        favorite: false
    }
] as const satisfies readonly Voice[];


/**
 * VOICE_INDEX = {
 * "awb": 0000, # Scottish male
 * "bdl": 1139, # US male
 * "clb": 2278, # US female
 * "jmk": 3417, # Canadian male 
 * "ksp": 4556, # Indian male
 * "rms": 5695, # US male
 * "slt": 6834, # US female
 * "smp": 7306, # US female (exemplo de voz do modelo)
 * }
 */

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