import { Annotation } from "@langchain/langgraph";
import { BaseMessage } from "@langchain/core/messages";

/**
 * Defines the shared state structure for our LangGraph agent graph.
 */
export const AgentState = Annotation.Root({
  // Accumulates chat messages (reducer concatenates new messages to the history)
  messages: Annotation<BaseMessage[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
  // Tracks whether the user's query violates the profile-relevance guardrails
  isOutOfSyllabus: Annotation<boolean>({
    reducer: (x, y) => y !== undefined ? y : x,
    default: () => false,
  }),
  // Contains the fully serialized resume context pulled from NeonDB
  profileContext: Annotation<string>({
    reducer: (x, y) => y !== undefined ? y : x,
    default: () => "",
  }),
  // Dynamically generated follow-up questions
  suggestedQuestions: Annotation<string[]>({
    reducer: (x, y) => y !== undefined ? y : x,
    default: () => [
      "What are your core technical skills?",
      "Tell me about the AiDE SRE Agents project.",
      "What certifications do you hold?",
      "Are you open to relocation or remote work?"
    ],
  }),
});

export type AgentStateType = typeof AgentState.State;
