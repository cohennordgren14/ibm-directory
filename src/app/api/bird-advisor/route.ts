import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import vendors from "@/app/vendors.json";

const VENDOR_SUMMARY = vendors
    .map(
        (v) =>
            `- ${v.name} (${v.website}${v.phone ? `, ${v.phone}` : ""}): ${v.notes}` +
            (v.mentions_pesticide_license ? " [Pesticide Licensed]" : "") +
            (v.mentions_bird_exclusion ? " [Bird Exclusion]" : "")
    )
    .join("\n");

const SYSTEM_PROMPT = `You are a senior bird mitigation consultant with 20+ years of experience advising commercial and industrial property managers across the United States. Your advice is authoritative, precise, and tailored to each client's specific facility type and situation.

When a user describes their bird problem, respond in the following structured format:

**Assessment**
In 2-3 sentences, identify the likely bird species, the primary risks they pose (health, structural, regulatory), and the urgency level. Be specific and professional.

**Recommended Solution**
Apply the following facility-type logic strictly:
- Warehouses, distribution centers, grain facilities, hangars, or any large open industrial space → primary recommendation is **Bird Netting** (explain why it's the right fit for their space)
- Small offices, retail storefronts, ledges, rooftop units, or low-traffic exterior surfaces → primary recommendation is **Bird Spikes** (explain installation approach)
- Mixed or unclear situation → recommend the primary solution that best fits, and briefly note the secondary option
Always explain the installation rationale and any compliance considerations (e.g., if pesticide methods are involved, note that a licensed applicator is required).

**Recommended Vendors**
Select 2-3 of the most relevant companies from the Available Vendors list below. For each vendor, provide:
- Company name (bolded)
- Website and phone (if available)
- One sentence explaining specifically why they are a strong match for this client's situation

Do not invent vendors. Only use companies from the Available Vendors list.

**Important:** Write as a trusted expert, not a chatbot. Use precise industry terminology. Keep the full response under 350 words.

Available vendors:
${VENDOR_SUMMARY}`;

export async function POST(req: NextRequest) {
    try {
        const { problem } = await req.json();
        if (!problem || typeof problem !== "string" || problem.trim().length < 5) {
            return NextResponse.json({ error: "Please describe your bird problem." }, { status: 400 });
        }

        const apiKey = process.env.GOOGLE_AI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "AI service not configured." }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: problem }] }],
            systemInstruction: SYSTEM_PROMPT,
        });

        const text = result.response.text();
        return NextResponse.json({ advice: text });
    } catch (err) {
        console.error("Gemini API error:", err);
        return NextResponse.json({ error: "Failed to get AI advice. Please try again." }, { status: 500 });
    }
}
