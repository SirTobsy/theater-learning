import { describe, expect, it } from 'vitest';
import { VOICES } from '#lib/services/tts/voices/catalog.ts';
import { isTtsModelId } from '#lib/services/tts/models/catalog.ts';

describe('TTS voices', () => {
	it('only references registered models', () => {
		for (const voice of VOICES) expect(isTtsModelId(voice.model)).toBe(true);
	});

	it('has unique voice codes', () => {
		const codes = VOICES.map((voice) => voice.code);
		expect(new Set(codes).size).toBe(codes.length);
	});

	it('has exactly one default voice per model that has voices', () => {
		const models = new Set(VOICES.map((voice) => voice.model));
		for (const model of models) {
			const defaults = VOICES.filter((voice) => voice.model === model && voice.default);
			expect(defaults).toHaveLength(1);
		}
	});
});
