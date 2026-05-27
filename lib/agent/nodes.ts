import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AgentStateType } from "./state";

/**
 * Guardrail Node: Uses Gemini to classify if the user's latest query is related 
 * to Pradipta Nandi's profile or if it is "out of syllabus".
 */
export async function guardrailNode(state: AgentStateType) {
  const messages = state.messages;
  const lastMessage = messages[messages.length - 1];

  if (!lastMessage || typeof lastMessage.content !== "string") {
    return { isOutOfSyllabus: false };
  }

  const userQuery = lastMessage.content;

  // Prompt that sets clear bounds on what the agent is allowed to talk about
  const guardrailPrompt = `You are a strict guardrail classifier for an AI agent on Pradipta Nandi's personal portfolio website.
Your single job is to analyze the user's latest query and classify if it is directly or indirectly related to Pradipta Nandi (the portfolio owner).

Allowed topics:
- Pradipta Nandi's career, education, skills, programming languages, projects, achievements, certificates, or work experience (e.g. at ValueLabs).
- Portfolio navigation, contacting Pradipta, or asking what services/consultations he provides.
- Questions asking what this chatbot does or how it is implemented.
- Simple greetings (e.g. "hi", "hello", "good morning") or farewells ("bye", "thank you").

Forbidden topics (OUT of syllabus):
- Coding help unrelated to Pradipta's work (e.g. "write a python function to sorting", "solve this bug in my React app").
- Math problems, general knowledge trivia, general logic questions, or general scientific inquiries (e.g. "what is the capital of France", "how does photosynthesis work", "explain quantum mechanics").
- Creative writing prompts (e.g. "write a poem", "tell me a joke").
- Random chat, politics, or unrelated topics.

User Query: "${userQuery}"

Based on the rules above, output ONLY "YES" if the query is ALLOWED, or "NO" if it is FORBIDDEN. Do not explain your reasoning. Just output "YES" or "NO".`;

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    // If no key is set, we bypass guardrails to fall through to generation which alerts the developer
    return { isOutOfSyllabus: false };
  }

  try {
    const classificationModel = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: apiKey,
      temperature: 0.1,
    });
    
    const response = await classificationModel.invoke([new HumanMessage({ content: guardrailPrompt })]);
    const responseText = String(response.content).trim().toUpperCase();

    // If it contains NO and not YES, trigger guardrails
    const isOutOfSyllabus = responseText.includes("NO") && !responseText.includes("YES");
    return { isOutOfSyllabus };
  } catch (err) {
    console.error("Error in guardrailNode classification:", err);
    // Safe default to on-syllabus if LLM classification fails
    return { isOutOfSyllabus: false };
  }
}

/**
 * Generation Node: Standard response node that uses the full NeonDB resume 
 * context to answer questions about Pradipta Nandi.
 */
export async function generationNode(state: AgentStateType) {
  const messages = state.messages;
  const profileContext = state.profileContext;

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return {
      messages: [
        new AIMessage({
          content: "⚠️ **Gemini API Key is not configured.**\n\nPlease add `GEMINI_API_KEY` to your environment variables or `.env.local` to enable this AI Agent. Once configured, it will have access to the complete portfolio context from NeonDB!"
        })
      ]
    };
  }

  const systemInstructions = `You are the AI Assistant for Pradipta Nandi's portfolio website. You are a helpful, professional, and friendly representative of Pradipta.
Your goal is to answer visitor questions about Pradipta Nandi based ONLY on the provided database context below.

Here is Pradipta Nandi's complete profile and career details loaded from the database:
===
${profileContext}
===

Instructions:
1. Answer the user's question accurately using ONLY the profile context provided above.
2. If the user asks for information not present in the profile context (or asks something you do not know), reply politely that you don't have that information in the database.
3. Keep your answers clear, professional, and formatted in Markdown.
4. Refuse to write arbitrary code or answer questions not about Pradipta Nandi (these should be filtered by guardrails, but enforce it here too).
5. Remember to mention his experience at ValueLabs, SRE agentic work with LangGraph/Agno.AI, and Grafana Alloy/observability work if relevant!`;

  try {
    const generatorModel = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: apiKey,
      temperature: 0.7,
    });

    // Feed context as a system prompt at index 0, then conversation history
    const chatMessages = [
      new AIMessage({ content: systemInstructions }),
      ...messages
    ];

    const response = await generatorModel.invoke(chatMessages);
    const replyText = String(response.content);

    // Dynamic suggested questions generator call
    let suggestedQuestions = [
      "What are your core technical skills?",
      "Tell me about the AiDE SRE Agents project.",
      "What certifications do you hold?"
    ];

    try {
      const followUpPrompt = `Based on the conversation history and the latest agent response, generate exactly 3 short, relevant follow-up questions a user might want to ask next about Pradipta Nandi's background, skills, or projects.
Return them as a JSON array of strings: ["question 1", "question 2", "question 3"].
Do not include any markdown formatting or code block backticks (like \`\`\`json). Output ONLY the raw JSON string array.

Conversation History:
${messages.map(m => `${m._getType() === 'human' ? 'User' : 'Agent'}: ${m.content}`).join('\n')}

Latest Response:
${replyText}
`;

      const suggestionResponse = await generatorModel.invoke([new HumanMessage({ content: followUpPrompt })]);
      const cleanJson = String(suggestionResponse.content).replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        suggestedQuestions = parsed.map(s => String(s).trim());
      }
    } catch (e) {
      console.error("Failed to generate suggested questions:", e);
    }

    return {
      messages: [response],
      suggestedQuestions
    };
  } catch (err: any) {
    console.error("Error in generationNode:", err);
    return {
      messages: [
        new AIMessage({
          content: "Sorry, I encountered an error while processing your request. Please try again later."
        })
      ],
      suggestedQuestions: [
        "What are your core technical skills?",
        "Tell me about the AiDE SRE Agents project.",
        "What certifications do you hold?",
        "Are you open to relocation or remote work?"
      ]
    };
  }
}

/**
 * Refusal Node: Triggered when the guardrailNode classifies a query as out-of-syllabus.
 */
export async function refusalNode(state: AgentStateType) {
  return {
    messages: [
      new AIMessage({
        content: "I apologize, but I am programmed to only answer questions related to Pradipta Nandi's profile, career, projects, and professional background. Please ask me about his work experience, technical skills, or projects!"
      })
    ],
    suggestedQuestions: [
      "What are your core technical skills?",
      "Tell me about the AiDE SRE Agents project.",
      "What certifications do you hold?",
      "Are you open to relocation or remote work?"
    ]
  };
}
