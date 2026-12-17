import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCheck,
  Clock3,
} from "lucide-react";
import { tracks, type Track } from "../content/curriculum";
import { interviews, type Interview } from "../content/interviews";
import {
  matchesProblem,
  reviewedCount,
  reviewState,
  trackFor,
  trackProblems,
  unitLink,
  type Reviews,
} from "../content/study";
import { StudySearch, trackIcons } from "./Curriculum";
import { Sources } from "./Sources";
import type { useReviews } from "./reviews";

export function InterviewLibrary({
  track,
  reviews,
}: {
  track?: Track;
  reviews: Reviews;
}) {
  const [query, search] = useState("");
  const list = interviews.filter(
    (problem) =>
      (!track || problem.track === track.id) && matchesProblem(problem, query),
  );
  return (
    <>
      <p>
        Senior practice for your own editor. Choose a brief, work independently
        and use its rubric to review your work.
      </p>
      <StudySearch
        label="Search interviews"
        placeholder="Search problems, tracks or skills"
        query={query}
        update={search}
      />
      <div
        className="interview-filters"
        role="group"
        aria-label="Interview tracks"
      >
        <a href="#Interviews" aria-current={!track ? "page" : undefined}>
          All tracks
        </a>
        {tracks.map((t) => (
          <a
            key={t.id}
            href={"#Interviews/" + t.id}
            aria-current={track === t ? "page" : undefined}
          >
            {t.title}
          </a>
        ))}
      </div>
      <div className="result-count" role="status">
        {list.length
          ? list.length +
            (list.length === 1 ? " problem" : " problems") +
            " · " +
            reviewedCount(list, reviews) +
            " reviewed"
          : "No matching problems. Clear your search or change track."}
      </div>
      {tracks.map((t, index) => {
        const problems = list.filter((p) => p.track === t.id);
        if (!problems.length) return null;
        const Icon = trackIcons[index];
        return (
          <div className="interview-group" key={t.id}>
            <div className="track-heading">
              <h2>
                <Icon aria-hidden /> {t.title}
              </h2>
              <a className="link" href={"#Curriculum/" + t.id}>
                Study track <ArrowRight aria-hidden />
              </a>
            </div>
            <div className="brief-grid">
              {problems.map((problem) => (
                <a
                  className="card brief-card"
                  key={problem.id}
                  href={"#" + problem.id}
                >
                  <small>
                    {problem.id} · {problem.minutes} min
                  </small>
                  <h3>{problem.title}</h3>
                  <div>
                    <span>{problem.format}</span>
                    <strong>{reviewState(problem, reviews)}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

export function ProblemPage({
  problem,
  review,
}: {
  problem: Interview;
  review: ReturnType<typeof useReviews>;
}) {
  const track = trackFor(problem.track)!;
  const unit = track.modules.find((u) => u.activities.includes(problem.id))!;
  const series = trackProblems(track.id);
  const next = series[series.indexOf(problem) + 1];
  const checks = review.reviews[problem.id] ?? [];
  return (
    <>
      <a className="link" href={"#Interviews/" + track.id}>
        <ArrowLeft aria-hidden /> {track.title} interviews
      </a>
      <h1>{problem.title}</h1>
      <div className="brief-meta">
        <span className="kind Interviews">
          <BriefcaseBusiness aria-hidden /> Senior interview
        </span>
        <b>
          {problem.id} · {problem.format}
        </b>
        <span>
          <Clock3 aria-hidden /> {problem.minutes} min
        </span>
      </div>
      <div className="problem-layout">
        <article>
          <section>
            <h2>Interview brief</h2>
            <p>{problem.brief}</p>
            <h3>Requirements</h3>
            <ul>
              {problem.requirements.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <h3>Constraints</h3>
            <ul>
              {problem.constraints.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <div className="example">
              <h3>Example</h3>
              <p>{problem.example}</p>
            </div>
            <Sources sources={problem.sources} original />
          </section>
        </article>
        <section className="rubric">
          <h2>
            <CheckCheck aria-hidden /> Self-review
          </h2>
          <p>
            Work in your own editor. For each criterion, check that your work
            meets it. Only your checklist is saved on this device.
          </p>
          <fieldset>
            <legend className="sr-only">Review criteria</legend>
            {problem.rubric.map((text) => (
              <label key={text}>
                <input
                  type="checkbox"
                  checked={checks.includes(text)}
                  onChange={(e) =>
                    review.change(problem, text, e.target.checked)
                  }
                />
                <span>{text}</span>
              </label>
            ))}
          </fieldset>
          <progress
            value={checks.length}
            max={problem.rubric.length}
            aria-label="Criteria reviewed"
          />
          <strong role="status">
            {reviewState(problem, review.reviews)} · {checks.length} of{" "}
            {problem.rubric.length} criteria
          </strong>
          {review.temporary && (
            <p role="alert">
              Local storage is unavailable. This review is temporary.
            </p>
          )}
          <p>
            Self-reviews are separate from automatically checked activities.
          </p>
        </section>
      </div>
      <div className="brief-nav">
        <a href={unitLink(unit)} className="link">
          Back to curriculum
        </a>
        {next ? (
          <a href={"#" + next.id} className="primary">
            Next problem <ArrowRight aria-hidden />
          </a>
        ) : (
          <a href="#Interviews" className="primary">
            All interview problems <ArrowRight aria-hidden />
          </a>
        )}
      </div>
    </>
  );
}
