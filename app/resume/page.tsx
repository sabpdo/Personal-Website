import type { Metadata } from "next";
import { profile, resume } from "@/lib/content";
import { Arrow } from "@/components/Drawings";

export const metadata: Metadata = {
  title: "Resume — Sabrina Do",
  description: "Resume of Sabrina Do, software engineer at Meta, MIT computer science.",
};

export default function Resume() {
  const { education: ed, experience, skills, research, fellowships, leadership, highSchool } = resume;
  const jobs = (list: typeof experience) => (
    <div className="jobs">
      {list.map((job) => (
        <article className="job reveal" key={`${job.company}-${job.dates}`}>
          <div className="job-head">
            <h3>{job.company} <span className="job-title">— {job.title}</span></h3>
            <p className="job-meta">{[job.dates, job.location].filter(Boolean).join(" · ")}</p>
          </div>
          {job.bullets.length > 0 && (<ul>{job.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>)}
        </article>
      ))}
    </div>
  );
  return (
    <div className="wrap page resume">
      <header className="page-head resume-head">
        <div>
          <p className="eyebrow"><span className="num">01</span>Resume</p>
          <h1>Sabrina Do</h1>
          <p className="page-sub">
            Software Engineer at Meta · New York ·{" "}
            <a href={`mailto:${profile.email}`} className="inline-link">{profile.email}</a>
          </p>
        </div>
        <a className="btn btn-solid no-print" href={profile.resumePdf} target="_blank" rel="noreferrer">
          Download PDF <Arrow />
        </a>
      </header>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">01</span>Experience</h2>
        <div className="jobs">
          {experience.map((job) => (
            <article className="job reveal" key={`${job.company}-${job.dates}`}>
              <div className="job-head">
                <h3>
                  {job.company} <span className="job-title">— {job.title}</span>
                </h3>
                <p className="job-meta">
                  {[job.dates, job.location].filter(Boolean).join(" · ")}
                </p>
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
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">02</span>Education</h2>
        <article className="job reveal">
          <div className="job-head">
            <h3>{ed.school}</h3>
            <p className="job-meta">{ed.years}</p>
          </div>
          <p className="edu-line">
            {ed.degree} · {ed.gpa}
          </p>
          <p className="edu-detail">
            <strong>Classes:</strong> {ed.classes.join(", ")}
          </p>
          <p className="edu-detail">
            <strong>Awards:</strong> {ed.awards.join(" · ")}
          </p>
          <p className="edu-detail">
            <strong>Organizations:</strong> {ed.orgs.join(" · ")}
          </p>
        </article>
        <article className="job reveal">
          <div className="job-head">
            <h3>{highSchool.school}</h3>
            <p className="job-meta">{highSchool.years}</p>
          </div>
          <p className="edu-line">{highSchool.degree}</p>
          <p className="edu-detail">{highSchool.detail}</p>
        </article>
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">03</span>Research</h2>
        {jobs(research)}
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">04</span>Fellowships &amp; Programs</h2>
        {jobs(fellowships)}
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">05</span>Leadership &amp; Service</h2>
        {jobs(leadership)}
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">06</span>Skills</h2>
        <p className="skills reveal">
          {skills.map((s) => (
            <span className="skill" key={s}>{s}</span>
          ))}
        </p>
      </section>
    </div>
  );
}
