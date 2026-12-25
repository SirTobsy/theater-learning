import { describe, expect, it } from 'vitest';
import resolver, { type CMUArcticVoiceCode } from '#lib/services/tts/models/speech-t5/cmu-arctic/CMUArcticVoiceResolver.ts';
import { voicesFor } from '#lib/services/tts/voices/catalog.ts';

describe('CMUArcticVoiceResolver', () => {
	it('resolves every speech-t5 voice to 512 finite values', async () => {
		const voices = voicesFor('speech-t5');
		expect(voices.length).toBeGreaterThan(0);

		for (const voice of voices) {
			const embedding = await resolver.resolve(voice.code);

			expect(embedding, voice.code).toBeInstanceOf(Float32Array);
			expect(embedding, voice.code).toHaveLength(512);
			expect(embedding.every(Number.isFinite), voice.code).toBe(true);
		}
	});

	it('gives each voice a different embedding', async () => {
		const embeddings = await Promise.all(voicesFor('speech-t5').map((v) => resolver.resolve(v.code)));
		const fingerprints = embeddings.map((e) => e.slice(0, 8).join(','));

		expect(new Set(fingerprints).size).toBe(embeddings.length);
	});

	it('returns the same embedding on repeated calls', async () => {
		const [voice] = voicesFor('speech-t5');

		expect(await resolver.resolve(voice.code)).toBe(await resolver.resolve(voice.code));
	});

	it('throws for an unknown voice code', async () => {
		await expect(resolver.resolve('nope' as CMUArcticVoiceCode)).rejects.toThrow(/No speaker embedding/);
	});
});
