import { GoogleGenAI } from "@google/genai";
import { DocumentAnalysis, type DocumentAnalysisType } from "@shared/schema";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "" 
});

export async function analyzeLegalDocument(text: string): Promise<DocumentAnalysisType> {
  try {
    const systemPrompt = `You are a legal expert specializing in contract analysis and risk assessment. 
    Analyze the provided legal document text and identify potentially risky clauses.
    
    For each risky clause found, provide:
    - A clear title/name for the clause
    - The exact text of the clause
    - Risk level (high, medium, or low)
    - A detailed risk assessment explaining potential consequences
    - Specific recommendations for negotiation or mitigation
    
    Also provide:
    - Count of total clauses analyzed
    - Count by risk level
    - Overall recommendations for the document
    
    Focus on clauses that could:
    - Expose unlimited liability
    - Restrict future employment (non-compete)
    - Transfer excessive risk to one party
    - Contain vague or unfavorable termination conditions
    - Include unusual indemnification requirements
    - Contain IP assignment issues
    - Have problematic dispute resolution terms
    
    Respond with JSON in the specified format.`;

    const responseSchema = {
      type: "object",
      properties: {
        totalClauses: { type: "number" },
        highRisk: { type: "number" },
        mediumRisk: { type: "number" },
        lowRisk: { type: "number" },
        clauses: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              text: { type: "string" },
              riskLevel: { type: "string", enum: ["high", "medium", "low"] },
              riskAssessment: { type: "string" },
              recommendation: { type: "string" }
            },
            required: ["title", "text", "riskLevel", "riskAssessment", "recommendation"]
          }
        },
        overallRecommendations: {
          type: "array",
          items: { type: "string" }
        },
        analysisDate: { type: "string" }
      },
      required: ["totalClauses", "highRisk", "mediumRisk", "lowRisk", "clauses", "overallRecommendations", "analysisDate"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
      contents: `Analyze this legal document for risky clauses and return a JSON response with the following structure:
{
  "totalClauses": number,
  "highRisk": number,
  "mediumRisk": number,  
  "lowRisk": number,
  "clauses": [
    {
      "title": "string",
      "text": "string",
      "riskLevel": "high" | "medium" | "low",
      "riskAssessment": "string", 
      "recommendation": "string"
    }
  ],
  "overallRecommendations": ["string"],
  "analysisDate": "string"
}

Document text:\n\n${text}`,
    });

    const rawJson = response.text;
    console.log(`Raw JSON from Gemini: ${rawJson}`);

    if (rawJson) {
      const analysisData = JSON.parse(rawJson);
      analysisData.analysisDate = new Date().toLocaleString();
      
      // Validate the response with our schema
      const validatedAnalysis = DocumentAnalysis.parse(analysisData);
      return validatedAnalysis;
    } else {
      throw new Error("Empty response from Gemini API");
    }
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw new Error(`Failed to analyze document: ${error}`);
  }
}
