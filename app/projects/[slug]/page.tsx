import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects, projectBySlug, stripPhotos } from "@/lib/content";
import { Arrow } from "@/components/Drawings";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

// PodiGuard gets a demo/features landing treatment. Every feature below
// is taken from PodiGuard's existing verified content in lib/content.ts
// (long description, highlights, why/hardest/next, demo video titles) —
// no invented patient data, metrics, or features.
const PODIGUARD_FEATURES = [
  {
    title: "Photo upload",
    body: "Patients are guided through taking a clear photo of their wound from home, without needing a clinician there to frame the shot.",
  },
  {
    title: "In-browser framing",
    body: "Real-time detection in the browser helps them frame a usable wound photo, covering position, distance, and light as they take it.",
  },
  {
    title: "Progress tracking",
    body: "Each home photo joins a progress timeline, so healing can be followed over time instead of judged from a single snapshot.",
  },
  {
    title: "English and Arabic",
    body: "The photo guidance works in both English and Arabic, so patients can follow it in the language they are comfortable with.",
  },
  {
    title: "Clinician review",
    body: "The progress timeline is built for a clinician to review, and a clinician should review the wound analysis before any real patient uses it.",
  },
];

// Intrinsic size of a /projects/*.svg shot, read from its header at
// build time so the <img> reserves the right box (no CLS, item 9).
// Shots are not all 16:10, so a fixed ratio would distort the reserve.
function shotSize(src: string): { width: number; height: number } {
  try {
    const head = readFileSync(join(process.cwd(), "public", src), "utf8").slice(0, 512);
    const m = head.match(/width="(\d+)" height="(\d+)"/);
    if (m) return { width: Number(m[1]), height: Number(m[2]) };
  } catch { /* fall through to the common size */ }
  return { width: 960, height: 600 };
}

export function generateStaticParams() {
  return [...allProjects.map((p) => ({ slug: p.slug })), { slug: "golden-book-official" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return { title: "Project — Sabrina Do" };
  return { title: `${p.name} — Sabrina Do`, description: p.description, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: `${p.name} — Sabrina Do`, description: p.description, url: `/projects/${p.slug}`, type: "website", images: p.shots?.[0] ? [{ url: p.shots[0].src, alt: p.shots[0].alt }] : undefined }, twitter: { card: "summary_large_image", title: `${p.name} — Sabrina Do`, description: p.description, images: p.shots?.[0] ? [p.shots[0].src] : undefined } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const idx = allProjects.findIndex((x) => x.slug === p.slug);
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];
  const isPodiGuard = p.slug === "podiguard";
  const isDarkroom = p.slug === "darkroom";

  const facts = (p.highlights?.length || p.complexity) ? (
    <div className={`project-page-facts${p.complexity ? "" : " is-single"}`}>
      {p.highlights?.length ? (
        <section>
          <h2>Highlights</h2>
          <ul>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {p.complexity && (
        <section>
          <h2>Technical complexity</h2>
          <p>{p.complexity}</p>
        </section>
      )}
    </div>
  ) : null;

  const notes = (p.why || p.hardest || p.next) ? (
    <div className="project-page-notes">
      {p.why && (<section><h2>Why I built it</h2><p>{p.why}</p></section>)}
      {p.hardest && (<section><h2>The hardest part</h2><p>{p.hardest}</p></section>)}
      {p.next && (<section><h2>What I would improve next</h2><p>{p.next}</p></section>)}
    </div>
  ) : null;

  const detail = p.detail?.length ? (
    <div className="project-page-notes">
      {p.detail.map((d) => (
        <section key={d.heading}><h2>{d.heading}</h2><p>{d.body}</p></section>
      ))}
    </div>
  ) : null;

  // PodiGuard slides are link-only: the Google embed did not reliably
  // start on the title slide. Other presentations keep their embed.
  const presentation = p.presentation ? (
    isPodiGuard ? (
      <section className="project-embed-block">
        <h2>Presentation</h2>
        <p><a href={p.presentation.href} target="_blank" rel="noreferrer">Open presentation</a></p>
      </section>
    ) : (
      <section className="project-embed-block">
        <h2>Presentation</h2>
        <div className="project-embed">
          <iframe src={p.presentation.embed} title={p.presentation.title} loading="lazy" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
        <p><a href={p.presentation.href} target="_blank" rel="noreferrer">Open presentation</a></p>
      </section>
    )
  ) : null;

  const videos = p.videos?.length ? (
    <section className="project-embed-block" id={isPodiGuard ? "demo" : undefined}>
      <h2>{isPodiGuard ? "Demo" : "Demo videos"}</h2>
      <div className="project-videos">
        {p.videos.map((video) => (
          <figure key={video.embed} className="project-video">
            <div className="project-embed">
              <iframe src={video.embed} title={`${p.name} — ${video.title}`} loading="lazy" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
            <figcaption>{video.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  ) : null;

  const features = isPodiGuard ? (
    <section className="project-features" id="features">
      <h2>Features</h2>
      <div className="project-features-grid">
        {PODIGUARD_FEATURES.map((f) => (
          <article key={f.title} className="project-feature">
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  ) : null;

  const shots = p.shots?.length ? (
    <div className={`project-page-shots${p.shots.length === 1 ? " is-single" : ""}`}>
      {p.shots.map((shot) => (
        <figure key={shot.src} className="project-page-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} srcSet={shot.src.startsWith("/projects/") ? `${shot.src.replace(".svg", "-640.svg")} 640w, ${shot.src} 960w` : undefined} sizes="(max-width: 700px) 92vw, 900px" alt={shot.alt} {...shotSize(shot.src)} loading="lazy" decoding="async" />
          {shot.alt.toLowerCase().includes("sample data") && (
            <figcaption className="sample-data-label">Sample data</figcaption>
          )}
        </figure>
      ))}
    </div>
  ) : p.slug === "photography" ? (
    <div className="project-page-shots">
      {[1, 5, 0, 7].map((i) => {
        const photo = stripPhotos[i];
        return (
          <figure key={photo.caption} className="project-page-shot project-page-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src.replace("w=1200", "w=800")} srcSet={`${photo.src.replace("w=1200", "w=480")} 480w, ${photo.src.replace("w=1200", "w=800")} 800w, ${photo.src} 1200w`} sizes="(max-width: 700px) 92vw, 900px" alt={`${photo.caption} — ${photo.location}`} width={photo.w} height={photo.h} loading="lazy" decoding="async" />
            <figcaption>{photo.caption} · {photo.location}</figcaption>
          </figure>
        );
      })}
    </div>
  ) : null;

  return (
    <>
      <SiteNav />
      <div className="wrap page project-page">
        <p><Link href="/projects" className="home-more">All projects</Link></p>
        <header className="project-page-head">
          <h1>{p.name}</h1>
          {p.badge && <p><span className="project-badge">{p.badge}</span></p>}
          <p className="project-page-desc">{p.longDescription ?? p.description}</p>
          <p className="project-page-tags">{p.tags.join(" · ")}</p>
          <div className="detail-links">
            {isPodiGuard && (
              <a className="btn btn-solid btn-small" href="#demo">Watch the demo</a>
            )}
            {p.live && (
              <a className={`btn ${isPodiGuard ? "btn-line" : "btn-solid"} btn-small`} href={p.live} target="_blank" rel="noreferrer">
                Visit site <Arrow />
              </a>
            )}
            {isPodiGuard && (
              <a className="btn btn-line btn-small" href="#features">Features</a>
            )}
            {p.github && (
              <a className="btn btn-line btn-small" href={p.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {p.links?.map((l) => (
              <a key={l.href} className="btn btn-line btn-small" href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
            {p.note && <span className="row-note">{p.note}</span>}
          </div>
          {!isPodiGuard && !isDarkroom && facts}
        </header>

        {isPodiGuard ? (
          <>
            {videos}
            {presentation}
            {features}
            {facts}
            {notes}
            {detail}
            {shots}
          </>
        ) : isDarkroom ? (
          <>
            {shots}
            {facts}
            {notes}
            {detail}
            {presentation}
            {videos}
          </>
        ) : (
          <>
            {notes}
            {detail}
            {presentation}
            {videos}
            {shots}
          </>
        )}

        <nav className="project-page-nav" aria-label="More projects">
          <Link href={`/projects/${prev.slug}`} aria-label={`Previous project: ${prev.name}`}><span className="arrow-flip-wrap"><Arrow /></span> {prev.name}</Link>
          <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.name}`}>{next.name} <Arrow /></Link>
        </nav>
      </div>
      <SiteFooter />
    </>
  );
}
