import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: Request) {
  const { projectType, buildingScale, siteInfo, clientRequirements, budget, timeline, stylePreferences } = await req.json();

  const prompt = `You are a senior architect specializing in design brief development. Generate a comprehensive architectural design brief for the following project.

**Project Type:** ${projectType}
**Building Scale:** ${buildingScale}
**Site Information:** ${siteInfo}
**Client Requirements:** ${clientRequirements}
**Budget:** ${budget}
**Timeline:** ${timeline}
**Style Preferences:** ${stylePreferences}

**INSTRUCTIONS:**
Generate a comprehensive architectural design brief with the following sections:

1. **Project Overview** — Project name/type, location context, development scale, and brief description

2. **Design Concept Narrative** — A compelling design vision with:
   - Core design philosophy and approach
   - Primary architectural style direction
   - Key spatial concepts and organizational strategy
   - Inspirational references and precedents
   - Environmental and contextual response

3. **Spatial Program** — Detailed room/space requirements:
   - List of spaces with approximate square footage
   - Functional relationships and adjacency requirements
   - Special use spaces and their needs
   - Outdoor/landscaped areas

4. **Site Analysis Summary** — Design response to site conditions:
   - Topography and grading considerations
   - Solar orientation and daylighting strategy
   - Wind patterns and ventilation
   - Views and privacy considerations
   - Zoning and setback requirements
   - Landscape and environmental features

5. **Technical Requirements:**
   - Structural system recommendations
   - MEP (Mechanical, Electrical, Plumbing) approach
   - Materials palette direction
   - Sustainability/LEED targets
   - Building code compliance notes

6. **Design Development Phases** — Proposed phasing strategy

7. **Success Metrics** — How design success will be measured

Format as clean markdown with headers, tables, and bullet points. Be specific with dimensions, quantities, and design intent.`;

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({ model, prompt });

  return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain' } });
}
