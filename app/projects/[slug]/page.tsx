import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects, projectBySlug, stripPhotos } from "@/lib/content";
import { Arrow, CodeSample, Motif } from "@/components/Drawings";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

export function generateStaticParams() {
  return [...allProjects.map((p) => ({ slug: p.slug })), { slug: "golden-book-official" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return { title: "Project — Sabrina Do" };
  return { title: `${p.name} — Sabrina Do`, description: p.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const idx = allProjects.findIndex((x) => x.slug === slug);
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];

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
            {p.live && (
              <a className="btn btn-solid btn-small" href={p.live} target="_blank" rel="noreferrer">
                Visit <Arrow />
              </a>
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
        </header>

        {(p.why || p.hardest || p.next) && (
          <div className="project-page-notes">
            {p.why && (<section><h2>Why I built it</h2><p>{p.why}</p></section>)}
            {p.hardest && (<section><h2>The hardest part</h2><p>{p.hardest}</p></section>)}
            {p.next && (<section><h2>What I would improve next</h2><p>{p.next}</p></section>)}
          </div>
        )}

        {p.presentation && (
          <section className="project-embed-block">
            <h2>Presentation</h2>
            <div className="project-embed">
              <iframe src={p.presentation.embed} title={p.presentation.title} loading="lazy" allowFullScreen />
            </div>
            <p><a href={p.presentation.href} target="_blank" rel="noreferrer">Open presentation</a></p>
          </section>
        )}

        {p.videos?.length ? (
          <section className="project-embed-block">
            <h2>Demo videos</h2>
            <div className="project-videos">
              {p.videos.map((video) => (
                <figure key={video.embed} className="project-video">
                  <div className="project-embed">
                    <iframe src={video.embed} title={`${p.name} — ${video.title}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                  </div>
                  <figcaption>{video.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {p.shots?.length ? (
          <div className={`project-page-shots${p.shots.length === 1 ? " is-single" : ""}`}>
            {p.shots.map((shot) => (
              <figure key={shot.src} className="project-page-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt={shot.alt} loading="lazy" />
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
                  <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" />
                  <figcaption>{photo.caption} · {photo.location}</figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className={`project-page-tile tile-${idx % 4}`} aria-hidden="true">
            {p.slug === "decaf-compiler" ? <CodeSample /> : <Motif name={p.motif} />}
          </div>
        )}

        <nav className="project-page-nav" aria-label="More projects">
          <Link href={`/projects/${prev.slug}`}>← {prev.name}</Link>
          <Link href={`/projects/${next.slug}`}>{next.name} →</Link>
        </nav>
      </div>
      <SiteFooter />
    </>
  );
}
