import { streamingApps } from "@/data/streamingApps";
import { Card } from "@/components/ui/Card";
import { ProjectCardBody } from "./ProjectCardBody";

/** Static, server-rendered grid shown until the interactive explorer hydrates. */
export function ArchiveFallback() {
  return (
    <div>
      <div className="mb-8 h-[52px] rounded-full border border-line bg-surface" aria-hidden="true" />
      <p className="mb-5 font-mono text-[13px] text-ink-soft">{streamingApps.length} projects</p>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {streamingApps.map((app) => (
          <li key={app.slug} id={app.slug}>
            <Card as="article" className="h-full">
              <ProjectCardBody app={app} />
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
