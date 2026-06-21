import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export async function analyzeCode(problem, topic, code) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      temperature: 0.2,
    },
  });

  const prompt = `
You are an expert coding interviewer.

Analyze the following solution.

Problem:
${problem}

Topic:
${topic}

Code:
${code}

Rules:

- optimizationScore must be an integer from 0 to 100.
- confidence must be an integer from 0 to 100.
- interviewReadiness must be an integer from 0 to 100.
- Evaluate code quality, correctness, efficiency, edge cases, optimization opportunities, and interview readiness.
- Return ONLY valid JSON.
- Do NOT add markdown.
- Do NOT add explanations.
- Do NOT wrap the response in \`\`\`json.
- recurringPattern should describe repeated mistakes or weak concepts.
- regressionAlert should indicate whether previously learned concepts appear forgotten.
- strengths should contain 2-5 positive observations.
- improvements should contain 2-5 areas needing improvement.
JSON format:

{
  "optimizationScore": 0,
  "confidence": 0,
  "interviewReadiness": 0,
  "strengths": ["string"],
"improvements": ["string"],
  "summary": "string",
  "rootCause": "string",
  "recurringPattern": "string",
"regressionAlert": "string",
  "edgeCases": ["string"],
  "prerequisites": ["string"],
  "recommendedQuestions": ["string"],
  "optimizationOpportunity": "string",
  "currentComplexity": {
    "time": "string",
    "space": "string"
  },
  "optimalComplexity": {
    "time": "string",
    "space": "string"
  }
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

 
console.log(import.meta.env.VITE_GEMINI_API_KEY);
  return text;
}