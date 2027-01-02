import Link from "next/link";
import { homeProjects, profile, resume, stripPhotos, type Project } from "@/lib/content";
import { Arrow } from "@/components/Drawings";
import SiteNav, { SiteFooter } from "@/components/SiteNav";
import CopyEmail from "@/components/CopyEmail";
import HomeProjectCard from "@/components/HomeProjectCard";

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

        <section className="home-section recruiter-path" aria-labelledby="recruiter-path">
          <div className="home-section-head"><h2 id="recruiter-path">For recruiters</h2></div>
          <p>Software Engineer at Instagram (Meta), MIT computer science. Strongest work: <Link href="/projects/darkroom">Darkroom</Link>, <Link href="/projects/podiguard">PodiGuard</Link>, <Link href="/projects/palimpzest">Palimpzest</Link>.</p>
          <p className="recruiter-links"><a href={profile.resumePdf}>Resume PDF</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub<span className="sr-only"> (opens in new tab)</span></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<span className="sr-only"> (opens in new tab)</span></a><a href={`mailto:${profile.email}`}>Email</a></p>
          <p className="now-line"><strong>Now:</strong> building at Instagram, training for a sub-1:55 half marathon, and shooting landscape and wildlife photos.</p>
        </section>

        <section className="home-section" aria-labelledby="home-projects">
          <div className="home-section-head">
            <h2 id="home-projects">Projects</h2>
            <Link href="/projects" className="home-more">All projects <Arrow /></Link>
          </div>
          <div className="home-project-grid">
            {homeProjects.map((p) => <HomeProjectCard key={p.slug} p={p} fallback={preview(p)} />)}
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
            <a href="https://sabrina-photography.vercel.app" target="_blank" rel="noreferrer" className="home-more">Photography site<span className="sr-only"> (opens in new tab)</span> <Arrow /></a>
          </div>
          <div className="home-photo-row" role="region" aria-label="Photographs, scroll sideways for more" tabIndex={0}>
            {[stripPhotos[0], stripPhotos[3], stripPhotos[5]].map((photo) => (
              <a key={photo.caption} href={photo.href} className="home-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src.replace("w=1200", "w=640")} srcSet={`${photo.src.replace("w=1200", "w=400")} 400w, ${photo.src.replace("w=1200", "w=640")} 640w, ${photo.src.replace("w=1200", "w=960")} 960w`} sizes="(max-width: 640px) 78vw, 380px" alt={`${photo.caption} — ${photo.location}`} width={photo.w} height={photo.h} loading="lazy" decoding="async" />
                <span>{photo.caption} · {photo.location}</span>
              </a>
            ))}
          </div>
          <p className="home-photo-hint" aria-hidden="true">Scroll for more photos <Arrow /></p>
        </section>

        <section className="home-section home-contact" id="contact" aria-labelledby="home-contact">
          <div className="contact-panel">
            <div className="contact-intro">
              <span className="contact-mark" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <rect x="6" y="11" width="36" height="26" rx="2" />
                  <path d="m7 13 17 14L41 13" />
                </svg>
              </span>
              <h2 id="home-contact">Say hello</h2>
              <p>
                Email is the best way to reach me. You can also see what I am building on
                GitHub or connect with me on LinkedIn.
              </p>
              <p className="contact-place">{profile.location} · {profile.role}</p>
            </div>

            <div className="contact-actions">
              <a className="contact-email" href={`mailto:${profile.email}`}>
                <span>
                  <span className="contact-action-label">Email me</span>
                  <span className="contact-email-address">{profile.email}</span>
                </span>
                <Arrow />
              </a>

              <div className="contact-quick-actions">
                <CopyEmail email={profile.email} />
                <Link href="/resume" className="contact-resume">View resume</Link>
              </div>

              <div className="contact-socials">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <span className="contact-social-name">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="m17 14-9 10 9 10M31 14l9 10-9 10" />
                    </svg>
                    GitHub
                  </span>
                  <span className="contact-social-handle">sabpdo<span className="sr-only"> (opens in new tab)</span> <Arrow /></span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-social-name">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="15" cy="14" r="3" />
                      <path d="M15 22v15M25 37V22m0 7c2-4 5-6 8-6 4 0 6 3 6 8v6" />
                    </svg>
                    LinkedIn
                  </span>
                  <span className="contact-social-handle">Sabrina Do<span className="sr-only"> (opens in new tab)</span> <Arrow /></span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
