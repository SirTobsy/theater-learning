// The datasets-server builds its filter index lazily; the first requests may
// answer with "the dataset index is loading" until the index is ready.
const INDEX_LOADING_MAX_RETRIES = 5;
const INDEX_LOADING_RETRY_DELAY_MS = 3000;

interface FilterResponse {
    rows?: { row_idx: number; row: { filename: string; xvector: number[] } }[];
    error?: string;
}

class HuggingfaceClient {
    async fetchFilter(url: URL): Promise<FilterResponse> {
        for (let attempt = 0; ; attempt++) {
            const response = await fetch(url);
            const data: FilterResponse = await response.json().catch(() => ({}));

            const indexLoading = data.error?.includes('index is loading') ?? false;
            if (indexLoading && attempt < INDEX_LOADING_MAX_RETRIES) {
                await new Promise((resolve) => setTimeout(resolve, INDEX_LOADING_RETRY_DELAY_MS));
                continue;
            }

            if (!response.ok || data.error) {
                throw new Error(
                    `Failed to fetch voice embedding (${response.status}): ${data.error ?? response.statusText}`
                );
            }

            return data;
        }
    }
}

export default new HuggingfaceClient();