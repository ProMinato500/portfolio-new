import { StateGraph } from "@langchain/langgraph";
import { AgentState } from "./state";
import { guardrailNode, generationNode, refusalNode } from "./nodes";

/**
 * Conditional router edge: directs state execution based on the outOfSyllabus flag
 */
function shouldContinue(state: typeof AgentState.State) {
  if (state.isOutOfSyllabus) {
    return "refuse";
  }
  return "generate";
}

// Instantiate and orchestrate our state workflow graph
const workflow = new StateGraph(AgentState)
  // 1. Declare nodes
  .addNode("guardrail", guardrailNode)
  .addNode("generate", generationNode)
  .addNode("refuse", refusalNode)

  // 2. Define routing paths
  .addEdge("__start__", "guardrail")
  .addConditionalEdges("guardrail", shouldContinue, {
    refuse: "refuse",
    generate: "generate",
  })
  
  // 3. Connect nodes to end of execution
  .addEdge("generate", "__end__")
  .addEdge("refuse", "__end__");

// Compile and export the runnable graph
export const agentGraph = workflow.compile();
