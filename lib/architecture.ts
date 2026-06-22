export const techStack = [
  "Next.js App Router + React Server Components for a fast, SEO-friendly learning shell",
  "TypeScript, Tailwind CSS, Framer Motion, and lucide-react for a polished, animated design system",
  "PostgreSQL with pgvector for relational learning records plus semantic retrieval over uploaded content",
  "Prisma or Drizzle ORM, Redis queues, and object storage for ingestion jobs and original files",
  "OpenAI multimodal + structured outputs for extraction, flashcards, mind maps, quizzes, and age-calibrated explanations",
  "Text-to-speech pipeline for auditory learners and podcast-style lesson recaps",
  "Auth.js or Clerk for authentication, Stripe for subscriptions, and Sentry/PostHog for observability"
];

export const databaseSchema = `
users(id, email, name, age, grade_level, created_at)
learner_profiles(id, user_id, primary_style, secondary_style, reading_level, motivation_tags, accessibility_needs, onboarding_payload)
courses(id, owner_id, title, source_type, subject, difficulty, visibility, created_at)
course_materials(id, course_id, file_url, file_type, checksum, extracted_text_url, status, metadata)
concepts(id, course_id, title, summary, mastery_weight, embedding vector(1536))
study_plans(id, user_id, course_id, style, weekly_minutes, milestones_json, current_module_id)
study_modules(id, plan_id, concept_id, mode, title, estimated_minutes, content_json, order_index)
flashcards(id, concept_id, front, back, hint, difficulty, style_variant)
mind_map_nodes(id, course_id, concept_id, label, node_type, position_json)
mind_map_edges(id, course_id, source_node_id, target_node_id, relationship)
practice_attempts(id, user_id, course_id, test_type, raw_score, predicted_score, weakness_json, created_at)
practice_questions(id, course_id, standard_code, stem, choices_json, answer, rationale, difficulty)
chat_sessions(id, user_id, course_id, age_context, style_context, created_at)
chat_messages(id, session_id, role, content, citations_json, created_at)
`;
