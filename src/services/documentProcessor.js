export async function extractTextFromDocument(base64Data, mimeType) {
    const apiKey = import.meta.env.VITE_CLAUDE_API_KEY;

    if (!apiKey || apiKey === 'dummy_key_for_now') {
        // Return dummy data for development without valid API key
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Parsed business idea: An innovative AI-powered SaaS tool for local coffee shops to predict hourly demand and manage inventory.");
            }, 1500);
        });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 4096,
            messages: [{
                role: 'user',
                content: [
                    {
                        type: 'document',
                        source: {
                            type: 'base64',
                            media_type: mimeType,
                            data: base64Data
                        }
                    },
                    {
                        type: 'text',
                        text: `Extract the business idea from this document. Provide:
            1. Main business concept/idea
            2. Target market/audience
            3. Location (if mentioned)
            4. Key value proposition
            5. Any specific goals or metrics
            
            Format as a concise summary suitable for analysis.`
                    }
                ]
            }]
        })
    });

    if (!response.ok) {
        throw new Error('API request failed');
    }

    const data = await response.json();
    return data.content[0].text;
}
