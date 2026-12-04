import "server-only";
import { z } from "zod";
import data from "./profile.json";

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const text = z.string().min(1);

const SkillGroupSchema = z.object({ group: text, items: z.array(text) });

const ProjectSchema = z
  .object({
    name: text,
    desc: text,
    story: z.string(),
    tags: z.array(text),
    demo: z.string(),
    code: z.string(),
    image: z.string(),
  })
  .transform((p) => ({ ...p, id: slug(p.name) }));

const RoleSchema = z
  .object({
    when: text,
    title: text,
    org: text,
    line: text,
    story: z.string(),
  })
  .transform((e) => ({ ...e, id: slug(`${e.title} ${e.org} ${e.when}`) }));

const FaqSchema = z.object({ q: text, a: text });

const ProfileSchema = z.object({
  name: text,
  role: text,
  location: text,
  email: text,
  linkedin: z.string(),
  github: z.string(),
  availability: text,
  summary: text,
  lookingFor: text,
  skills: z.array(SkillGroupSchema),
  projects: z.array(ProjectSchema),
  experience: z.array(RoleSchema),
  faq: z.array(FaqSchema),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Role = z.infer<typeof RoleSchema>;
export type Faq = z.infer<typeof FaqSchema>;

export const CV_URL = "/cv.pdf";

const parsed = ProfileSchema.safeParse(data);
if (!parsed.success) {
  throw new Error(
    `content/profile.json is invalid:\n${z.prettifyError(parsed.error)}`,
  );
}

export const profile = parsed.data;
