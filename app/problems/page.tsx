import type { Metadata } from "next";
import ProblemExplorer from "@/components/ProblemExplorer";
import { problems } from "@/data/problems";
import { getTopicBySlug } from "@/data/topics";

export const metadata: Metadata = {
  title: "Problems",
  description: "Browse all interview problems and filter them by topic and difficulty.",
};

export default async function ProblemsPage({ searchParams }: PageProps<"/problems">) {
  // the topic cards on the home page link here with ?topic=arrays etc.
  const { topic } = await searchParams;
  // ignore topics that do not exist, like ?topic=abc
  const initialTopic = typeof topic === "string" && getTopicBySlug(topic) ? topic : "all";

  return (
    <>
      <section className="bg-grid border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
            Problems
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            All problems
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            {problems.length} classic interview problems. Search by title or filter by topic and
            difficulty.
          </p>
        </div>
      </section>

      {/* key makes the explorer reset when the topic in the URL changes */}
      <ProblemExplorer key={initialTopic} initialTopic={initialTopic} />
    </>
  );
}
