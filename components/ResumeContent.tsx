import { profile, resume } from "@/lib/content";
import { Arrow } from "@/components/Drawings";

type Job = (typeof resume.experience)[number];

function Jobs({ list }: { list: Job[] }) {
  return (
    <div className="jobs">
      {list.map((job) => (
        <article className="job" key={`${job.company}-${job.dates}`}>
          <div className="job-head">
            <h3>
              {job.company} <span className="job-title">— {job.title}</span>
            </h3>
            <p className="job-meta">{[job.dates, job.location].filter(Boolean).join(" · ")}</p>
          </div>
          {job.bullets.length > 0 && (
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export default function ResumeContent() {
  const { education: ed, experience, skills, research, fellowships, leadership, highSchool } = resume;
  return (
    <div className="resume-content">
      <header className="resume-head">
        <p className="resume-kicker">Resume</p>
        <h2 className="resume-name">Sabrina Do</h2>
        <p className="resume-role">Software Engineer at Instagram (Meta)</p>
        <p className="resume-contact">
          <span>New York</span>
          <span aria-hidden="true" className="resume-dot" />
          <a href={`mailto:${profile.email}`} className="inline-link">{profile.email}</a>
          <span aria-hidden="true" className="resume-dot" />
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-link">GitHub</a>
          <span aria-hidden="true" className="resume-dot" />
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-link">LinkedIn</a>
        </p>
        <div className="resume-rule" aria-hidden="true"><i /></div>
        <a className="btn btn-solid no-print resume-download" href={profile.resumePdf} target="_blank" rel="noreferrer">
          Download PDF <Arrow />
        </a>
      </header>

      <section className="section">
        <h3 className="section-label">Experience</h3>
        <Jobs list={experience} />
      </section>

      <section className="section">
        <h3 className="section-label">Education</h3>
        <article className="job">
          <div className="job-head">
            <h3>{ed.school}</h3>
            <p className="job-meta">{ed.years}</p>
          </div>
          <p className="edu-line">{ed.degree} · {ed.gpa}</p>
          <p className="edu-detail"><strong>Classes:</strong> {ed.classes.join(", ")}</p>
          <p className="edu-detail"><strong>Awards:</strong> {ed.awards.join(" · ")}</p>
          <p className="edu-detail"><strong>Organizations:</strong> {ed.orgs.join(" · ")}</p>
        </article>
        <article className="job">
          <div className="job-head">
            <h3>{highSchool.school}</h3>
            <p className="job-meta">{highSchool.years}</p>
          </div>
          <p className="edu-line">{highSchool.degree}</p>
          <p className="edu-detail">{highSchool.detail}</p>
        </article>
      </section>

      <section className="section">
        <h3 className="section-label">Research</h3>
        <Jobs list={research} />
      </section>

      <section className="section">
        <h3 className="section-label">Fellowships &amp; Programs</h3>
        <Jobs list={fellowships} />
      </section>

      <section className="section">
        <h3 className="section-label">Leadership &amp; Service</h3>
        <Jobs list={leadership} />
      </section>

      <section className="section">
        <h3 className="section-label">Skills</h3>
        <p className="skills">
          {skills.map((s) => (
            <span className="skill" key={s}>{s}</span>
          ))}
        </p>
      </section>
    </div>
  );
}
