import Link from "next/link";
import { homeProjects, profile, resume, stripPhotos, type Project } from "@/lib/content";
import { Arrow } from "@/components/Drawings";
import SiteNav, { SiteFooter } from "@/components/SiteNav";
import CopyEmail from "@/components/CopyEmail";

function preview(p: Project): { src: string; alt: string } {
  if (p.shots?.length) return p.shots[0];
  const photo = stripPhotos[1];
  return { src: photo.src, alt: `${photo.caption} — ${photo.location}` };
}

const shortExperience = resume.experience.filter((j) =>
  ["Instagram (Meta)", "Harmonie Health", "Instagram", "Meta", "NASA"].includes(j.company),
);

export default function HomeContent({ roomFallback = false }: { roomFallback?: boolean }) {
  return (
    <>
      <SiteNav />
      <div className="wrap">
        {roomFallback && (
          <p className="room-fallback-note" role="status">
            The 3D room needs WebGL, which this browser could not start. Here is the regular site instead.
          </p>
        )}

        <section className="home-hero">
          <div className="home-hero-text">
            <h1>Sabrina Do</h1>
            <p className="home-intro">
              I&apos;m a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.
            </p>
            <p className="home-hero-links">
              <Link href="/projects" className="btn btn-solid">See my projects <Arrow /></Link>
              <Link href="/resume" className="btn btn-line">Resume</Link>
              <a href={`mailto:${profile.email}`} className="home-hero-quiet">Email me</a>
              <Link href="/" className="home-hero-quiet">3D room</Link>
            </p>
          </div>
          <figure className="headshot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/headshot.svg" alt="Sabrina Do" width={800} height={800} fetchPriority="high" decoding="async" />
          </figure>
        </section>

        <section className="home-section" aria-labelledby="home-projects">
          <div className="home-section-head">
            <h2 id="home-projects">Projects</h2>
            <Link href="/projects" className="home-more">All projects <Arrow /></Link>
          </div>
          <div className="home-project-grid">
            {homeProjects.map((p) => {
              const shot = preview(p);
              return (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="home-project-card">
                  <span className="home-project-shot">
                    {(p.shots?.length ? p.shots : [shot]).map((s2, si) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={s2.src} src={s2.src} alt={si === 0 ? s2.alt : ""} loading="lazy"
                        className="tour-frame" style={{ animationDelay: `${si * 2.4}s` }} />
                    ))}
                  </span>
                  <span className="home-project-name">{p.name}</span>
                  <span className="home-project-desc">{p.description}</span>
                  {p.badge && <span className="project-badge">{p.badge}</span>}
                  <span className="home-project-tags">{p.tags.join(" · ")}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="home-section" aria-labelledby="home-experience">
          <div className="home-section-head">
            <h2 id="home-experience">Experience</h2>
            <Link href="/resume" className="home-more">Full resume <Arrow /></Link>
          </div>
          <ul className="home-experience">
            {shortExperience.map((j) => (
              <li key={`${j.company}-${j.dates}`}>
                <span className="home-exp-company">{j.company}</span>
                <span className="home-exp-title">{j.title}</span>
                <span className="home-exp-dates">{j.dates}</span>
              </li>
            ))}
            <li>
              <span className="home-exp-company">MIT</span>
              <span className="home-exp-title">B.S. Computer Science and Engineering</span>
              <span className="home-exp-dates">2022 – 2026</span>
            </li>
          </ul>
        </section>

        <section className="home-section" aria-labelledby="home-photos">
          <div className="home-section-head">
            <h2 id="home-photos">Photos</h2>
            <a href="https://sabrina-photography.vercel.app" className="home-more">Photography site <Arrow /></a>
          </div>
          <div className="home-photo-row">
            {[stripPhotos[0], stripPhotos[3], stripPhotos[5]].map((photo) => (
              <a key={photo.caption} href={photo.href} className="home-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src.replace("w=1200", "w=800")} alt={`${photo.caption} — ${photo.location}`} loading="lazy" decoding="async" />
                <span>{photo.caption} · {photo.location}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="home-section home-contact" id="contact" aria-labelledby="home-contact">
          <h2 id="home-contact">Contact</h2>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {" · "}
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            {" · "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
          <CopyEmail email={profile.email} />
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
