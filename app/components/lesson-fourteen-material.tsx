"use client";

import { Fragment, useEffect, useState } from "react";
import { printCurrentPage } from "../lib/print-material";

const question = "Some people say a tutor’s main job is to help students prepare for their next test or assignment, while others think it’s more important to help students build long-term study skills for future learning. Which do you believe is more important?";

const models = [
  {
    label: "MODEL ANSWER 1 · PERSONAL EXPERIENCE",
    text: "I think helping students build long-term study skills is more important. For example, when I was in middle school, I used to study only the night before a test. My tutor taught me how to make a weekly study plan and review my mistakes. After a few months, I could identify my weak areas and prepare for tests on my own. Even after I stopped taking lessons, I continued using those methods. That experience showed me that learning how to study independently could help me with many future tests, not just the next one.",
  },
  {
    label: "MODEL ANSWER 2 · EXPLANATION",
    text: "I think helping students build long-term study skills is more important. A tutor can teach students how to plan their study time and identify what they don’t understand. For example, instead of simply explaining the answers before a test, the tutor could show students how to review their mistakes and decide what to practice next. Then, when they face another test, they can prepare more independently. Preparing for an immediate test is useful, but these skills can help students succeed across different subjects, even after they stop working with a tutor.",
  },
];

const teacherClues = [
  {
    title: "Independent learning beyond tutoring",
    explanation: [
      "Teach students to identify what they do not understand and choose suitable practice.",
      "Have them check their reasoning before asking the tutor for an answer.",
      "Greater independence → students can handle new learning tasks after tutoring ends."
    ],
    personalExperience: [
      "Before: I waited for my tutor whenever I got stuck on homework.",
      "Change: She taught me to locate the difficult step and check a similar example.",
      "Result: I could work through new problems independently after our lessons ended."
    ]
  },
  {
    title: "Lasting time-management habits",
    explanation: [
      "Help students set weekly goals and divide large tasks into manageable steps.",
      "Teach them to schedule regular study time across several subjects.",
      "A reusable routine → less last-minute pressure and better preparation for future deadlines."
    ],
    personalExperience: [
      "Before: I studied only the night before a test and often felt overwhelmed.",
      "Change: My tutor helped me make a weekly plan with small daily goals.",
      "Result: I kept using the routine when several subjects had deadlines in the same week."
    ]
  },
  {
    title: "Study methods that support future learning",
    explanation: [
      "Teach students to recall key ideas without looking and revisit them over time.",
      "Show them how to adapt these methods to vocabulary, science, or other subjects.",
      "Transferable study methods → stronger retention and continued learning beyond one test."
    ],
    personalExperience: [
      "Before: I reread my English notes but soon forgot what I had studied.",
      "Change: My tutor showed me how to quiz myself and review difficult items later.",
      "Result: I also used the method in science and remembered material for later units."
    ]
  },
  {
    title: "Addressing urgent gaps in understanding",
    explanation: [
      "Identify a concept the student needs for an upcoming test and the next class.",
      "Provide a clear explanation and focused practice on that specific difficulty.",
      "Immediate understanding → readiness for the test and the ability to keep up in class."
    ],
    personalExperience: [
      "Before: I had a math test coming up but still struggled with fractions.",
      "Change: My tutor explained the steps and gave me similar problems to solve.",
      "Result: I was ready for the test and could follow the next lesson more easily."
    ]
  },
  {
    title: "Specific feedback before an assignment deadline",
    explanation: [
      "Review the task requirements and identify the student's most important difficulty.",
      "Give focused feedback on an outline or draft so the student can revise it.",
      "Timely guidance → a clearer assignment completed before the deadline."
    ],
    personalExperience: [
      "Before: My essay was due in two days, but my ideas did not support my main point.",
      "Change: My tutor asked me to explain each example and reorganize my outline.",
      "Result: I revised the essay myself and submitted a clearer response on time."
    ]
  },
  {
    title: "Rebuilding confidence through immediate progress",
    explanation: [
      "Prepare students for an approaching assessment with achievable practice tasks.",
      "Show them which question types they can now handle and what still needs practice.",
      "Visible short-term progress → less anxiety and renewed motivation to participate."
    ],
    personalExperience: [
      "Before: After a low quiz score, I felt anxious and avoided answering in class.",
      "Change: My tutor helped me practice the question types on the next quiz.",
      "Result: My score improved, and I felt confident enough to participate again."
    ]
  }
];

function ModelNotes({ modelNumber }: { modelNumber: number }) {
  const [notes, setNotes] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const inputId = `lesson-14-model-${modelNumber}-notes`;
  const storageKey = `toefl-speaking:lesson-14:model-${modelNumber}:notes`;

  useEffect(() => {
    try {
      setNotes(window.localStorage.getItem(storageKey) ?? "");
    } catch {
      setSaveFailed(true);
    }
    setLoaded(true);
  }, [storageKey]);

  function updateNotes(value: string) {
    setNotes(value);
    try {
      window.localStorage.setItem(storageKey, value);
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }

  return (
    <section className="lesson-fourteen-notes">
      <label htmlFor={inputId}>My Notes · Model {modelNumber}</label>
      <textarea
        id={inputId}
        name={inputId}
        rows={5}
        value={notes}
        onChange={(event) => updateNotes(event.target.value)}
        disabled={!loaded}
        placeholder="Write your notes here…"
        aria-describedby={`${inputId}-status`}
      />
      <p className="lesson-fourteen-notes-status" id={`${inputId}-status`} role="status">
        {saveFailed ? "Notes could not be saved. Please copy them before leaving this page." : "Notes are saved automatically in this browser."}
      </p>
      <div className="lesson-fourteen-notes-print" aria-hidden="true">{notes}</div>
    </section>
  );
}

const studentTips = [
  {
    flow: "Opinion → past difficulty → tutor’s help → change → lasting benefit",
    points: [
      "Describe one specific study problem and what your tutor taught you.",
      "Show what changed and why the benefit lasted beyond one test.",
    ],
  },
  {
    flow: "Opinion → how it helps → example → wider benefit",
    points: [
      "Explain how a tutor’s guidance helps students study independently.",
      "Give an example and compare the lasting benefit with one test.",
    ],
  },
];

function ModelAnswers({ withNotes = false, answers = models }: { withNotes?: boolean; answers?: typeof models }) {
  return answers.map((model, index) => (
    <Fragment key={model.label}>
      {withNotes && (
        <section className="lesson-fourteen-student-tips" aria-label={`Model ${index + 1} quick tips`}>
          <h4>MODEL {index + 1} · QUICK TIPS</h4>
          <p>{studentTips[index].flow}</p>
          <ul>{studentTips[index].points.map((point) => <li key={point}>{point}</li>)}</ul>
        </section>
      )}
      <section className="abstract-answer-box">
        <span>{model.label}</span>
        <p>{model.text}</p>
      </section>
      {withNotes && <ModelNotes modelNumber={index + 1} />}
    </Fragment>
  ));
}

function TeacherClues({ start, end }: { start: number; end: number }) {
  return <div className="lesson-fourteen-teacher-clues">
    {teacherClues.slice(start, end).map((clue, index) => (
      <section className="lesson-fourteen-teacher-clue" key={clue.title}>
        <h3>Clue {start + index + 1} · {clue.title}</h3>
        <div className="teacher-speaking-grid abstract-clue-grid">
          <section>
            <h4>Explanation</h4>
            <p>Tutor’s action → student benefit → chosen priority</p>
            <ul className="hyphen-clue-list">
              {clue.explanation.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>
          <section>
            <h4>Personal Experience</h4>
            <p>Example clues to adapt to an experience</p>
            <ul className="hyphen-clue-list">
              {clue.personalExperience.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>
        </div>
      </section>
    ))}
  </div>;
}

export default function LessonFourteenMaterial() {
  return <>
    <section className="full-material speaking-material student-speaking analysis-speaking lesson-fourteen" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 14 — A Tutor’s Main Role</h2>
          <p className="material-version">Student Page · Personal Experience &amp; Explanation</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "student" })}>Print student page</button>
      </div>
      <p className="instructions">Choose which role is more important. Support your choice with an explanation or a personal experience.</p>
      <div className="abstract-example">
        <section className="abstract-question-box">
          <span>MAIN TOPIC · A TUTOR’S MAIN ROLE</span>
          <h3>{question}</h3>
        </section>
        <ModelAnswers withNotes />
      </div>
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen" id="lesson-14-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 14 — A Tutor’s Main Role</h2>
          <p className="material-version">Teacher’s Page 1 · Long-Term Study Skills · Clues 1–3</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "teacher" })}>Print teacher’s resource</button>
      </div>
      <a className="lesson-fourteen-strategy-link" href="#lesson-14-teaching-strategy">Teacher’s Page 2 · Test &amp; Assignment Preparation →</a>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <p className="instructions"><strong>Position: long-term study skills are more important.</strong> Choose a supporting clue and develop it through Explanation or Personal Experience. Show how the benefit lasts beyond the next test and why this makes long-term skills the tutor’s priority.</p>
      <TeacherClues start={0} end={3} />
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen lesson-fourteen-strategy" id="lesson-14-teaching-strategy">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 14 — A Tutor’s Main Role</h2>
          <p className="material-version">Teacher’s Page 2 · Test &amp; Assignment Preparation · Clues 4–6</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "lesson-14-strategy" })}>Print teacher’s page 2</button>
      </div>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <p className="instructions"><strong>Position: the next test or assignment should come first.</strong> Choose a supporting clue and develop it through Explanation or Personal Experience. Connect an urgent need to focused help and show why the immediate benefit makes this role the tutor’s priority.</p>
      <TeacherClues start={3} end={6} />
    </section>
  </>;
}
