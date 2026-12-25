import type {Voice} from "#lib/services/tts/Voice.ts";

// Source: TODO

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
export const SPEECH_T5_VOICES = [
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
] as const satisfies readonly (Voice & {model: "speech-t5"})[];
