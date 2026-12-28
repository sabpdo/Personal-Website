import { featured, profile, stripPhotos } from "@/lib/content";
import { Arrow } from "@/components/Drawings";

export default function Home() {
  const photo = stripPhotos[0];
  return (
    <div className="home wrap">
      <section className="hero">
        <div className="hero-text">
          <h1 className="hero-name">Sabrina Do</h1>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <figure className="hero-figure">
          <div className="hero-photo" style={{ backgroundImage: `url(${photo.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} width={photo.w} height={photo.h} />
          </div>
          <figcaption className="fig-caption">
            <span className="fig-title">{photo.caption}</span>
            <span>{photo.location}</span>
          </figcaption>
        </figure>
      </section>

      <section className="home-work" aria-label="Selected work">
        <h2 className="section-label">Selected work</h2>
        <div className="work-rows">
          {featured.map((p) => (
            <a key={p.name} className="work-row" href={p.live} target="_blank" rel="noreferrer">
              <span>
                <span className="work-name">{p.name}</span>
                <span className="work-desc" style={{ display: "block" }}>{p.description}</span>
                <span className="work-tags" style={{ display: "block" }}>
                  {p.tags.join(" · ")}{p.note ? ` — ${p.note}` : ""}
                </span>
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
