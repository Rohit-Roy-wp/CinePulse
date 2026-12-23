import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { InterviewPost, InterviewFrontmatter } from "./types";
import { calculateReadingTime } from "./utils";

const interviewsDirectory = path.join(process.cwd(), "content/interviews");

export function getAllInterviews(): InterviewPost[] {
  if (!fs.existsSync(interviewsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(interviewsDirectory);
  const allInterviews = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(interviewsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");

      const { data, content } = matter(fileContents);
      const frontmatter = data as InterviewFrontmatter;

      return {
        ...frontmatter,
        slug: frontmatter.slug || slug,
        content,
        readingTime: calculateReadingTime(content),
      };
    });

  return allInterviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getInterviewBySlug(slug: string): InterviewPost | null {
  try {
    const mdxPath = path.join(interviewsDirectory, `${slug}.mdx`);
    const mdPath = path.join(interviewsDirectory, `${slug}.md`);

    const fullPath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
    if (!fullPath) return null;

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const frontmatter = data as InterviewFrontmatter;

    return {
      ...frontmatter,
      slug: frontmatter.slug || slug,
      content,
      readingTime: calculateReadingTime(content),
    };
  } catch (e) {
    console.error(`Error reading interview ${slug}:`, e);
    return null;
  }
}

