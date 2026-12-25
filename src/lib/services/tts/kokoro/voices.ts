import type {Voice} from "#lib/services/tts/Voice.ts";

// Source: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
export const KOKORO_VOICES = [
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
    }
] as const satisfies readonly (Voice & {model: "kokoro"})[];
