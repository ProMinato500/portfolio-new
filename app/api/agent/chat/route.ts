import { NextResponse } from "next/server";
import { 
  getProjects, getExperiences, getCertifications, 
  getSkills, getPersonalDetails, getAwards, insertAgentQuery 
} from "@/lib/db/db";
import { agentGraph } from "@/lib/agent/graph";
import { HumanMessage, AIMessage } from "@langchain/core/messages";

export async function POST(req: Request) {
  try {
    const { message, history, sessionId } = await req.json();

    if (!message || !sessionId) {
      return NextResponse.json({ error: "Missing query message or session identifier." }, { status: 400 });
    }

    // 1. Fetch complete contextual profile from database in parallel
    const [projects, experiences, certifications, skills, personalDetails, awards] = await Promise.all([
      getProjects(),
      getExperiences(),
      getCertifications(),
      getSkills(),
      getPersonalDetails(),
      getAwards()
    ]);

    // 2. Serialize database profiles to compile LLM context string
    const profileContext = `
NAME: ${personalDetails.name}
HERO BADGE: ${personalDetails.heroBadge}
HERO HEADING: ${personalDetails.heroHeading}
HERO DESCRIPTION: ${personalDetails.heroDescription}

ABOUT HEADER: ${personalDetails.aboutTitle}
ABOUT SUMMARY PARAGRAPHS:
${personalDetails.aboutParagraphs.map((p, idx) => `Paragraph ${idx + 1}: ${p}`).join("\n")}

CONTACT INFORMATION:
- Email: ${personalDetails.email}
- Phone: ${personalDetails.phone}
- Location: ${personalDetails.location}
- LinkedIn URL: ${personalDetails.linkedinUrl}

PROFESSIONAL EXPERIENCE:
${experiences.map((exp) => `
Company: ${exp.company}
Role: ${exp.role}
Location: ${exp.location}
Duration: ${exp.duration}
Key Responsibilities:
${exp.bulletPoints.map((bp) => `  * ${bp}`).join("\n")}
`).join("\n---\n")}

FEATURED PROJECTS:
${projects.map((p) => `
Project Title: ${p.title}
Company Sponsor: ${p.company}
Category: ${p.category}
Overview: ${p.description}
Technologies: ${p.tags.join(", ")}
Achievements:
${p.bulletPoints.map((bp) => `  * ${bp}`).join("\n")}
`).join("\n---\n")}

PROFESSIONAL CERTIFICATIONS:
${certifications.map((c) => `- ${c.name} (Issued by ${c.issuer} in ${c.year})`).join("\n")}

HONORS & AWARDS:
${awards.map((a) => `- ${a.title} (Issued by ${a.issuer}): ${a.description}`).join("\n")}

TECHNICAL SKILLS INVENTORY:
${skills.map((s) => `- [Category: ${s.category}] ${s.name}`).join("\n")}
`;

    // 3. Re-hydrate conversation history into LangChain messages
    const inputMessages = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        if (msg.sender === "user") {
          inputMessages.push(new HumanMessage({ content: msg.text }));
        } else if (msg.sender === "agent") {
          inputMessages.push(new AIMessage({ content: msg.text }));
        }
      });
    }

    // Append current message
    inputMessages.push(new HumanMessage({ content: message }));

    // 4. Run LangGraph pipeline
    const graphResult = await agentGraph.invoke({
      messages: inputMessages,
      profileContext: profileContext,
    });

    // 5. Extract results
    const responseMessages = graphResult.messages;
    const lastResponse = responseMessages[responseMessages.length - 1];
    const replyText = lastResponse ? String(lastResponse.content) : "I apologize, but I could not compute a response.";
    const isOutOfSyllabus = graphResult.isOutOfSyllabus || false;

    // 6. Track & Log query in NeonDB for ML training / session analysis
    await insertAgentQuery({
      sessionId,
      query: message,
      isOutOfSyllabus
    });

    return NextResponse.json({
      success: true,
      reply: replyText,
      isOutOfSyllabus,
      suggestedQuestions: graphResult.suggestedQuestions || []
    });
  } catch (error: any) {
    console.error("Agent API error:", error);
    return NextResponse.json(
      { error: "Server error occurred in the AI agent runner: " + error.message },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
