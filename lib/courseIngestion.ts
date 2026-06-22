import OpenAI from "openai";
import { z } from "zod";

export const LearnerStyleSchema = z.enum(["visual", "auditory", "reading", "kinesthetic"]);

export const StudyMaterialSchema = z.object({
  courseTitle: z.string(),
  subject: z.string(),
  difficulty: z.string(),
  learnerStyle: LearnerStyleSchema,
  executiveSummary: z.string(),
  studyPlan: z.array(z.object({
    week: z.number(),
    goal: z.string(),
    modules: z.array(z.object({ title: z.string(), minutes: z.number(), activity: z.string() }))
  })),
  flashcards: z.array(z.object({ front: z.string(), back: z.string(), hint: z.string() })),
  mindMap: z.object({
    nodes: z.array(z.object({ id: z.string(), label: z.string(), type: z.string() })),
    edges: z.array(z.object({ source: z.string(), target: z.string(), relationship: z.string() }))
  }),
  audioScript: z.string(),
  interactiveTasks: z.array(z.object({ title: z.string(), mechanic: z.string(), successCriteria: z.string() })),
  citations: z.array(z.object({ page: z.number().optional(), quote: z.string() }))
});

export type StudyMaterial = z.infer<typeof StudyMaterialSchema>;

type IngestInput = {
  extractedText: string;
  learner: { age: number; gradeLevel: string; style: z.infer<typeof LearnerStyleSchema> };
};

export function buildCourseIngestionPrompt({ extractedText, learner }: IngestInput) {
  return [
    {
      role: "system" as const,
      content: `You are Brain Sync, an expert instructional designer and assessment writer. Transform raw course material into age-appropriate, learning-style-specific study assets. Prefer concise, factual outputs grounded only in supplied material. Flag missing information instead of inventing facts.`
    },
    {
      role: "user" as const,
      content: `Learner profile: age ${learner.age}, grade ${learner.gradeLevel}, primary style ${learner.style}.

Style rules:
- visual: prioritize diagrams, node labels, spatial metaphors, color-coded summaries.
- auditory: create conversational podcast scripts, memory chants, oral review prompts.
- reading: produce structured notes, definitions, outlines, and written recall prompts.
- kinesthetic: produce simulations, drag/drop tasks, experiments, and active challenges.

Return JSON matching the required schema.

COURSE MATERIAL:
${extractedText.slice(0, 120000)}`
    }
  ];
}

export async function createStudyMaterials(input: IngestInput): Promise<StudyMaterial> {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: buildCourseIngestionPrompt(input),
    response_format: { type: "json_object" },
    temperature: 0.35
  });

  const raw = completion.choices[0]?.message.content ?? "{}";
  return StudyMaterialSchema.parse(JSON.parse(raw));
}
