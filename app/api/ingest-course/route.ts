import { createStudyMaterials, LearnerStyleSchema } from "@/lib/courseIngestion";
import { NextResponse } from "next/server";
import pdf from "pdf-parse";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  const age = Number(form.get("age") ?? 15);
  const gradeLevel = String(form.get("gradeLevel") ?? "10th Grade");
  const style = LearnerStyleSchema.parse(form.get("style") ?? "visual");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a PDF file using the 'file' field." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const parsed = await pdf(buffer);
  const materials = await createStudyMaterials({ extractedText: parsed.text, learner: { age, gradeLevel, style } });

  return NextResponse.json({ materials });
}
