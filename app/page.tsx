"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from "lucide-react";
import {
  type AnswerValue,
  type Answers,
  allQuestions,
  answerLabels,
  calculateScore,
  getPriorityActions,
  scoreStatus,
  sections,
} from "@/lib/assessment";

const storageKey = "workstation-ergonomics-assessment-v1";
const answerOptions: AnswerValue[] = ["yes", "partly", "no", "na"];

export default function Home() {
  const [answers, setAnswers] = useState<Answers>({});
  const [activeSectionId, setActiveSectionId] = useState(sections[0].id);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved) as {
            answers?: Answers;
            activeSectionId?: string;
          };
          setAnswers(parsed.answers ?? {});
          if (parsed.activeSectionId && sections.some((section) => section.id === parsed.activeSectionId)) {
            setActiveSectionId(parsed.activeSectionId);
          }
        }
      } catch {
        setAnswers({});
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(hydrationTimer);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify({ answers, activeSectionId }));
  }, [activeSectionId, answers, isHydrated]);

  const activeIndex = sections.findIndex((section) => section.id === activeSectionId);
  const activeSection = sections[activeIndex] ?? sections[0];
  const answeredCount = allQuestions.filter((question) => answers[question.id]).length;
  const completionPercent = Math.round((answeredCount / allQuestions.length) * 100);
  const overallScore = calculateScore(allQuestions, answers);
  const priorityActions = useMemo(() => getPriorityActions(answers), [answers]);
  const isComplete = answeredCount === allQuestions.length;

  function setAnswer(questionId: string, answer: AnswerValue) {
    setAnswers((current) => ({
      ...current,
      [questionId]: answer,
    }));
  }

  function goToSection(index: number) {
    const nextSection = sections[index];
    if (nextSection) {
      setActiveSectionId(nextSection.id);
    }
  }

  function resetAssessment() {
    setAnswers({});
    setActiveSectionId(sections[0].id);
    window.localStorage.removeItem(storageKey);
  }

  return (
    <main className="shell">
      <section className="workspace" aria-labelledby="page-title">
        <aside className="sidebar" aria-label="Assessment progress">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <ClipboardCheck size={22} />
            </div>
            <div>
              <p className="eyebrow">Physical setup</p>
              <h1 id="page-title">Workstation assessment</h1>
            </div>
          </div>

          <div className="progress-block">
            <div className="progress-row">
              <span>{answeredCount} of {allQuestions.length} answered</span>
              <strong>{completionPercent}%</strong>
            </div>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>

          <nav className="section-nav" aria-label="Assessment sections">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const sectionScore = calculateScore(section.questions, answers);
              const completed = section.questions.every((question) => answers[question.id]);

              return (
                <button
                  className={`section-tab ${section.id === activeSection.id ? "active" : ""}`}
                  key={section.id}
                  onClick={() => goToSection(index)}
                  type="button"
                >
                  <Icon size={18} />
                  <span>{section.shortTitle}</span>
                  <small>{completed ? `${sectionScore ?? 0}%` : `${section.questions.filter((question) => answers[question.id]).length}/${section.questions.length}`}</small>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="main-panel">
          <header className="topbar">
            <div>
              <p className="eyebrow">Guided checklist</p>
              <h2>{activeSection.title}</h2>
              <p>{activeSection.description}</p>
            </div>
            <button className="icon-button" onClick={resetAssessment} title="Reset assessment" type="button">
              <RotateCcw size={18} />
            </button>
          </header>

          <section className="question-list" aria-label={`${activeSection.title} questions`}>
            {activeSection.questions.map((question) => (
              <article className="question-card" key={question.id}>
                <div className="question-copy">
                  <h3>{question.prompt}</h3>
                  <p>{question.detail}</p>
                </div>
                <div className="answer-grid" role="group" aria-label={question.prompt}>
                  {answerOptions
                    .filter((option) => option !== "na" || question.allowNotApplicable)
                    .map((option) => (
                      <button
                        className={`answer-button ${answers[question.id] === option ? "selected" : ""}`}
                        key={option}
                        onClick={() => setAnswer(question.id, option)}
                        type="button"
                      >
                        {answerLabels[option]}
                      </button>
                    ))}
                </div>
              </article>
            ))}
          </section>

          <div className="pager">
            <button className="secondary-button" disabled={activeIndex === 0} onClick={() => goToSection(activeIndex - 1)} type="button">
              <ArrowLeft size={17} />
              Previous
            </button>
            <button
              className="primary-button"
              disabled={activeIndex === sections.length - 1}
              onClick={() => goToSection(activeIndex + 1)}
              type="button"
            >
              Next
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <aside className="results-panel" aria-label="Assessment results">
          <div className="score-summary">
            <span className={`status-pill ${statusClass(overallScore)}`}>
              {overallScore !== null && overallScore >= 85 ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
              {scoreStatus(overallScore)}
            </span>
            <div className="score-number">{overallScore ?? "--"}<small>%</small></div>
            <p>{isComplete ? "Assessment complete. Review the highest-impact fixes below." : "Answer every item to finish your workstation readiness snapshot."}</p>
          </div>

          <section className="category-scores" aria-label="Category scores">
            <h2>Category scores</h2>
            {sections.map((section) => {
              const score = calculateScore(section.questions, answers);
              return (
                <div className="score-row" key={section.id}>
                  <span>{section.shortTitle}</span>
                  <strong>{score ?? "--"}%</strong>
                </div>
              );
            })}
          </section>

          <section className="actions" aria-label="Prioritized action plan">
            <h2>Action plan</h2>
            {priorityActions.length > 0 ? (
              <ol>
                {priorityActions.map((action) => (
                  <li key={action.id}>{action.fix}</li>
                ))}
              </ol>
            ) : (
              <p className="empty-state">No priority fixes yet. Mark any item as partly or no to build your plan.</p>
            )}
          </section>

          <p className="disclaimer">
            This self-assessment supports workstation setup decisions. It is not medical advice or a workplace compliance determination.
          </p>
        </aside>
      </section>
    </main>
  );
}

function statusClass(score: number | null) {
  if (score === null) {
    return "neutral";
  }
  if (score >= 85) {
    return "good";
  }
  if (score >= 65) {
    return "attention";
  }
  return "priority";
}
