import { TtsWorkerMessenger } from './TtsWorkerMessenger';
import { AudioPlayer } from './AudioPlayer';
import { createNarrator, NARRATOR_ID } from './narrator';
import type {TtsModelId} from "#lib/services/tts/models.ts";
import type {VoiceCode} from "#lib/services/tts/voices.ts";

export interface Model {
    id: string;
    name: string;
}

export interface TTSSettings {
    model: TtsModelId;
    readOwnLines: boolean;
    beepOnOwnLines: boolean;
    readNarratorLines: boolean;
    pauseDuration: number;
    volume: number;
}

export interface Character {
    id: string;
    name: string;
    voiceCode: VoiceCode;
    isUserCharacter: boolean;
}

export interface ScriptLine {
    id: string;
    characterId: string;
    text: string;
    type: 'dialogue' | 'stage-direction' | 'scene-break';
    isUserLine?: boolean;
}

export class TtsService {
    private loadedModel: TtsModelId | null = null;
    private ttsWorkerMessenger: TtsWorkerMessenger;
    private audioPlayer: AudioPlayer;
    private playToken = 0;

    constructor(ttsWorker: TtsWorkerMessenger, audioPlayer: AudioPlayer) {
        this.ttsWorkerMessenger = ttsWorker;
        this.audioPlayer = audioPlayer;
    }

    async initialize(ttsSettings: TTSSettings): Promise<void> {
        if (this.loadedModel == ttsSettings.model) return;

        try {
            console.log('load model')
            if (await this.ttsWorkerMessenger.load(ttsSettings.model)) {
                this.loadedModel = ttsSettings.model;
            }
            // else?
        } catch (error) {
            console.error('Failed to initialize TTS Service:', error);
            throw new Error('TTS initialization failed', { cause: error });
        }
    }

    async stop(): Promise<void> {
        this.playToken++;
        await this.audioPlayer.stop();
    }

    async pause(): Promise<void> {
        await this.audioPlayer.pause();
    }

    async resume(): Promise<void> {
        await this.audioPlayer.resume();
    }

    async processScript(
        lines: ScriptLine[],
        characters: Character[],
        settings: TTSSettings,
        onLineStart?: (lineId: string) => void,
        onLineComplete?: (lineId: string) => void
    ): Promise<void> {
        const token = ++this.playToken;
        for (const line of lines) {
            if (token !== this.playToken) break;
            if (line.type === 'scene-break') continue;

            const isNarration = line.type === 'stage-direction';
            if (isNarration && !settings.readNarratorLines) continue;

            console.log('process line: ',line.text)
            // The narrator may not be configured yet, so fall back to a default one
            const character = isNarration
                ? characters.find(c => c.id === NARRATOR_ID) ?? createNarrator(settings.model)
                : characters.find(c => c.id === line.characterId);

            if (!character) {
                console.error(`Character not found for line: ${line.id}`);
                continue;
            }

            // The narrator is never the user's role
            const isUserLine = !isNarration && (character.isUserCharacter || line.isUserLine);

            // Notify line start
            onLineStart?.(line.id);

            if (isUserLine) {
                if (settings.beepOnOwnLines) {
                    await this.audioPlayer.beep();
                }

                if (settings.readOwnLines) {
                    // Read user's line
                    await this.readLine(line, settings, character, token);
                }
            } else {
                // Read another character's line
                await this.readLine(line, settings, character, token);
            }

            if (token !== this.playToken) break;

            // Notify line complete
            onLineComplete?.(line.id);
        }
    }

    async speak(text: string, character: Character, settings: TTSSettings): Promise<void> {
        await this.readLine({ id: 'preview', characterId: '', text, type: 'dialogue' }, settings, character);
    }

    async readLine(line: ScriptLine, settings: TTSSettings, character: Character, token?: number): Promise<void> {
        // TODO split long lines into multiple lines. Sweet spot is at 100-200 tokens out of the ~500 possible https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md

        // TODO get character voice from character

        this.audioPlayer.setVolume(settings.volume);
        // Read line
        const out = await this.ttsWorkerMessenger.generate(line.text, character.voiceCode);
        await this.audioPlayer.playAudio(out.audio, out.sampling_rate);
        if (token !== undefined && token !== this.playToken) return;
        // waiting promise
        await new Promise(resolve => setTimeout(resolve, settings.pauseDuration * 1000));
    }
}

export const ttsService = new TtsService(new TtsWorkerMessenger(), new AudioPlayer());
