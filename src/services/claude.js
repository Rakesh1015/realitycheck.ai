const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-3-5-sonnet-20241022';

export async function callClaude(prompt, onChunk = null, maxTokens = 2048) {
    const apiKey = import.meta.env.VITE_CLAUDE_API_KEY;
    const isStreaming = !!onChunk;

    // Check for missing or dummy key immediately
    if (!apiKey || apiKey === 'dummy_key_for_now' || apiKey === 'YOUR_CLAUDE_API_KEY') {
        throw new Error('MOCK_MODE');
    }

    const response = await fetch(CLAUDE_API_URL, {
        method: 'POST',
        headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
        },
        body: JSON.stringify({
            model: MODEL,
            max_tokens: maxTokens,
            stream: isStreaming,
            messages: [{ role: 'user', content: prompt }],
        }),
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `Claude API error: ${response.status}`);
    }

    if (isStreaming) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n");

            for (const line of lines) {
                if (line.startsWith("data: ")) {
                    try {
                        const data = JSON.parse(line.substring(6));
                        if (data.type === "content_block_delta" && data.delta?.text) {
                            fullText += data.delta.text;
                            onChunk(fullText);
                        }
                    } catch (e) { }
                }
            }
        }
        return fullText;
    } else {
        const data = await response.json();
        const text = data.content[0].text;
        return text;
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Idea Reality Analyzer
// ─────────────────────────────────────────────────────────────────────────────
export async function analyzeBusinessIdea(idea, location, audience = '') {
    try {
        return await callClaude(generateIdeaPrompt(idea, location, audience), 2048);
    } catch (e) {
        console.warn('Claude API failed or bypassed, using mock data:', e.message);
        return getMockIdeaAnalysis(idea, location);
    }
}

function generateIdeaPrompt(idea, location, audience) {
    return `You are a brutally honest business analyst. Analyze this business idea and return ONLY a JSON object (no markdown, no extra text).

Business Idea: ${idea}
Location: ${location}
Target Audience: ${audience || 'General consumers'}

Return this exact JSON structure:
{
  "score": <integer 0-100>,
  "scoreRationale": "<1-2 sentence explanation of the score>",
  "executiveSummary": "<3-4 sentence honest assessment>",
  "actionableAdvice": "<specific, concrete next step the founder should take>",
  "swot": {
    "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
    "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
    "opportunities": ["<opportunity 1>", "<opportunity 2>", "<opportunity 3>"],
    "threats": ["<threat 1>", "<threat 2>", "<threat 3>"]
  },
  "risks": [
    { "title": "<risk name>", "description": "<detail>", "severity": "High" },
    { "title": "<risk name>", "description": "<detail>", "severity": "Medium" },
    { "title": "<risk name>", "description": "<detail>", "severity": "Low" }
  ],
  "regulatoryHurdles": ["<hurdle 1>", "<hurdle 2>"]
}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Market Demand Predictor
// ─────────────────────────────────────────────────────────────────────────────
export async function predictMarketDemand(idea, location) {
    try {
        return await callClaude(generateMarketPrompt(idea, location), 1024);
    } catch (e) {
        console.warn('Claude API failed or bypassed, using mock data:', e.message);
        return getMockMarketDemand(idea);
    }
}

function generateMarketPrompt(idea, location) {
    return `You are a market research expert. Analyze market demand for this business and return ONLY a JSON object.

Business Idea: ${idea}
Location: ${location}

Return this exact JSON structure:
{
  "demandLevel": "High" | "Medium" | "Low",
  "saturationStatus": "Saturated" | "Moderate" | "Blue Ocean",
  "trendDirection": "Rising" | "Stable" | "Declining",
  "trendExplanation": "<2 sentences explaining the trend>",
  "forecast": [
    { "year": "Year 1", "growth": <integer percent>, "label": "<brief label>" },
    { "year": "Year 2", "growth": <integer percent>, "label": "<brief label>" },
    { "year": "Year 3", "growth": <integer percent>, "label": "<brief label>" }
  ],
  "pivotSuggestions": ["<pivot if saturated 1>", "<pivot 2>"],
  "blueOceanOpportunities": ["<differentiation angle 1>", "<angle 2>"]
}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Viral Potential Detector
// ─────────────────────────────────────────────────────────────────────────────
export async function analyzeViralPotential(idea, audience = '') {
    try {
        return await callClaude(generateViralPrompt(idea, audience), 1024);
    } catch (e) {
        console.warn('Claude API failed or bypassed, using mock data:', e.message);
        return getMockViralAnalysis(idea);
    }
}

function generateViralPrompt(idea, audience) {
    return `You are a viral marketing strategist. Evaluate the viral potential of this business concept and return ONLY a JSON object.

Business Idea: ${idea}
Target Audience: ${audience || 'General consumers'}

Return this exact JSON structure:
{
  "viralityScore": <integer 0-100>,
  "viralityCoefficient": <float e.g. 1.4>,
  "shareabilityFactors": ["<factor 1>", "<factor 2>", "<factor 3>"],
  "platforms": [
    { "name": "Instagram", "fitScore": <integer 0-100>, "reason": "<why>" },
    { "name": "LinkedIn", "fitScore": <integer 0-100>, "reason": "<why>" },
    { "name": "Twitter", "fitScore": <integer 0-100>, "reason": "<why>" },
    { "name": "TikTok", "fitScore": <integer 0-100>, "reason": "<why>" },
    { "name": "Facebook", "fitScore": <integer 0-100>, "reason": "<why>" }
  ],
  "taglines": ["<tagline 1>", "<tagline 2>", "<tagline 3>", "<tagline 4>", "<tagline 5>"],
  "contentStrategy": "<2-3 sentences on content approach>",
  "influencerType": "<description of ideal influencer>"
}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Mock Fallbacks (rich demo data when no API key)
// ─────────────────────────────────────────────────────────────────────────────
function getMockIdeaAnalysis(idea, location) {
    return {
        score: 74,
        scoreRationale: "Strong concept with real market demand, but faces moderate competition and regulatory overhead.",
        executiveSummary: `"${idea}" shows genuine potential in ${location}. The market is receptive but not undersupplied — positioning and execution speed will define success. Early traction with a niche segment is recommended before broader launch.`,
        actionableAdvice: "Secure 3 paying pilot customers before committing to a lease or major infrastructure. Validate pricing with real transactions, not surveys.",
        swot: {
            strengths: ["First-mover advantage in target niche", "Low customer acquisition cost via word-of-mouth", "Scalable model with recurring revenue potential"],
            weaknesses: ["High initial capital expenditure required", "Dependency on a small supplier pool", "Long sales cycle for B2B customers"],
            opportunities: ["Growing demand for sustainable alternatives", "Government grants available for green businesses", "Untapped corporate partnership channel"],
            threats: ["Established players with deep pockets", "Supply chain disruptions", "Regulatory changes in target market"]
        },
        risks: [
            { title: "Capital Burn Rate", description: "Without revenue in month 1-3, runway will deplete faster than projected.", severity: "High" },
            { title: "Market Timing", description: "Entering too early could mean educating the market at your own cost.", severity: "Medium" },
            { title: "Team Gaps", description: "Execution risk if no dedicated operations lead from day one.", severity: "Medium" }
        ],
        regulatoryHurdles: ["Business license and GST registration in target region", "Health/safety compliance if physical premises involved"]
    };
}

function getMockMarketDemand(idea) {
    return {
        demandLevel: "High",
        saturationStatus: "Moderate",
        trendDirection: "Rising",
        trendExplanation: "The market segment is experiencing consistent 18-22% YoY growth driven by shifting consumer priorities. Early entrants are still securing significant market share.",
        forecast: [
            { year: "Year 1", growth: 22, label: "Early Traction" },
            { year: "Year 2", growth: 38, label: "Growth Phase" },
            { year: "Year 3", growth: 55, label: "Scale" }
        ],
        pivotSuggestions: ["Niche down to premium segment to avoid commoditization", "Pivot to B2B SaaS model for recurring revenue"],
        blueOceanOpportunities: ["No player has combined AI personalization with this category", "Underserved Tier-2 city markets with lower competition"]
    };
}

function getMockViralAnalysis(idea) {
    return {
        viralityScore: 68,
        viralityCoefficient: 1.3,
        shareabilityFactors: ["Strong visual identity potential", "Relatable pain point with broad appeal", "Community-driven word-of-mouth mechanism"],
        platforms: [
            { name: "Instagram", fitScore: 82, reason: "High visual appeal and reels-friendly content" },
            { name: "LinkedIn", fitScore: 71, reason: "B2B angle resonates with professional founders" },
            { name: "Twitter", fitScore: 65, reason: "Thought leadership and debate potential" },
            { name: "TikTok", fitScore: 58, reason: "Can work with behind-the-scenes content" },
            { name: "Facebook", fitScore: 45, reason: "Older demographic, lower organic reach" }
        ],
        taglines: [
            "Stop Guessing. Start Building.",
            "Your idea deserves the truth before it costs you everything.",
            "Reality-tested. Market-proven. Launch-ready.",
            "The brutal truth your business plan needs.",
            "Know before you go."
        ],
        contentStrategy: "Lead with founder POV content showing the real journey. Combine educational posts about the problem space with authentic behind-the-scenes storytelling to build trust before selling.",
        influencerType: "Micro-influencers (10k-100k) in the entrepreneur/startup niche who share authentic business journeys, not polished success stories."
    };
}
