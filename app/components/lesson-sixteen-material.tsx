"use client";

import { Fragment, useEffect, useState } from "react";
import { printCurrentPage } from "../lib/print-material";

// Source: “spekaing question bank”, Question 1 and its brainstorm.
const question = "Many students worry about fairness in group projects, such as when some members don’t contribute equally but still receive the same grade. What do you think is one effective way to ensure fairness in collaborative learning?";

const models = [
  {
    label: "MODEL ANSWER 1 · PERSONAL EXPERIENCE",
    text: "I think teachers should give individual assignments alongside group projects. For example, in a science project, two classmates and I did most of the research, but everyone received the same grade. In our next project, the teacher asked each person to submit a short report on their own assigned section. Since we all had a clear responsibility, everyone contributed more consistently. The reports also showed the teacher what each student had actually accomplished. I felt that my effort was recognized. This experience showed me that individual assignments can encourage participation and help teachers assess contributions more fairly.",
  },
  {
    label: "MODEL ANSWER 2 · EXPLANATION",
    text: "One effective way to ensure fairness is to give individual assignments alongside a group project. Each student could be responsible for a specific task and submit a short report on that work. This can reduce free-riding because students know they must show their own contribution. It also gives teachers accurate information about what each member accomplished. For example, in a group presentation, each student could explain the research behind their assigned section. Teachers could then assess individual work as well as the group's final result. This would recognize students' effort while keeping teamwork an important part of the task.",
  },
];

const studentTips = [
  {
    flow: "Solution → unfair situation → teacher’s change → my response → fairer result",
    points: [
      "Describe unequal contributions in a group project and the individual task your teacher added.",
      "Show how everyone’s responsibility became clearer and how the teacher recognized individual work.",
    ],
  },
  {
    flow: "One solution → how it works → specific example → fairer participation and assessment",
    points: [
      "Explain how individual assignments discourage free-riding and reveal each student’s contribution.",
      "Keep both reasons connected to the same solution, since the question asks for one effective way.",
    ],
  },
];

const teacherClues = [
  {
    title: "Individual assignments alongside group projects",
    explanation: [
      "Give each student a specific task and a short individual assignment linked to the group project.",
      "Personal responsibility → less free-riding, since everyone must show their own work.",
      "Individual submissions → accurate information about what each student accomplished and fairer assessment.",
    ],
    personalExperience: [
      "Before: I did most of the research, but every group member received the same grade.",
      "Change: Our teacher asked each member to submit a report on their assigned section.",
      "Result: Everyone completed a task, and the teacher could recognize our individual contributions.",
    ],
  },
  {
    title: "Confidential peer feedback with specific examples",
    explanation: [
      "Ask members to describe each person’s contribution using clear criteria and examples.",
      "Have the teacher compare the feedback with submitted work before deciding individual grades.",
      "Evidence from teammates → a fuller picture of contributions, including work behind the scenes.",
    ],
    personalExperience: [
      "Before: My group’s presenter received most of the attention, although I had organized the research.",
      "Change: Our teacher asked us to explain each member’s contribution in a private form.",
      "Result: My teammates described my research, and the teacher recognized that work too.",
    ],
  },
  {
    title: "Clear roles and a balanced work plan",
    explanation: [
      "Have the group agree on roles, deadlines, and a reasonable workload before starting.",
      "Ask the teacher to check task difficulty so the responsibilities are balanced.",
      "Clear expectations → fewer forgotten tasks and less work left to one reliable student.",
    ],
    personalExperience: [
      "Before: Our group had no work plan, so I ended up making almost every slide.",
      "Change: For the next project, we agreed on specific roles and deadlines with our teacher.",
      "Result: The workload was more balanced, and we could follow up on unfinished tasks early.",
    ],
  },
  {
    title: "Individual progress checks during the project",
    explanation: [
      "Schedule brief check-ins where each student shows the work completed so far.",
      "Use the check-ins to identify unequal participation and address difficulties before the deadline.",
      "Early support and accountability → fewer last-minute tasks pushed onto other members.",
    ],
    personalExperience: [
      "Before: We discovered on the final day that one member had not finished their section.",
      "Change: Our teacher introduced weekly progress checks for the next project.",
      "Result: We noticed problems sooner, and everyone had time to complete their own work.",
    ],
  },
  {
    title: "A shared record of contributions",
    explanation: [
      "Keep a shared work log that records completed tasks and links to drafts or research.",
      "Ask students to record useful contributions, including planning and organizing, with evidence.",
      "A visible record → the teacher can judge the quality of each contribution rather than rely on memory.",
    ],
    personalExperience: [
      "Before: Our teacher saw the final poster but could not tell who had done the research.",
      "Change: We kept a shared log with research notes, drafts, and completed tasks.",
      "Result: The teacher could see my contribution, and our group had fewer disagreements about credit.",
    ],
  },
  {
    title: "Brief individual explanations of completed work",
    explanation: [
      "After the group submission, ask each member to explain their own work and decisions.",
      "Use the same criteria for everyone and ask follow-up questions about specific contributions.",
      "Evidence of understanding → individual assessment alongside the group’s final result.",
    ],
    personalExperience: [
      "Before: One confident speaker presented our project, so the teacher heard little from the rest of us.",
      "Change: Each member then explained their own section and answered a short question.",
      "Result: I could show what I had learned and receive credit for my own work.",
    ],
  },
];

function ModelNotes({ modelNumber }: { modelNumber: number }) {
  const [notes, setNotes] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const inputId = `lesson-16-model-${modelNumber}-notes`;
  const storageKey = `toefl-speaking:lesson-16:model-${modelNumber}:notes`;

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

  return <section className="lesson-fourteen-notes">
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
  </section>;
}

function TeacherClues({ start, end }: { start: number; end: number }) {
  return <div className="lesson-sixteen-clues">
    {teacherClues.slice(start, end).map((clue, index) => (
      <section className="lesson-sixteen-clue" key={clue.title}>
        <h3>Clue {start + index + 1} · {clue.title}</h3>
        <div className="teacher-speaking-grid abstract-clue-grid">
          <section>
            <h4>Explanation</h4>
            <p>Action → individual contribution → fairness</p>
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

export default function LessonSixteenMaterial() {
  return <>
    <section className="full-material speaking-material student-speaking analysis-speaking lesson-fourteen lesson-sixteen" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 16 — Fairness in Group Projects</h2>
          <p className="material-version">Student Page · Personal Experience &amp; Explanation</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "student" })}>Print student page</button>
      </div>
      <p className="instructions">Suggest one effective way to make group projects fairer. Explain how it helps, or support it with a personal experience.</p>
      <div className="abstract-example">
        <section className="abstract-question-box">
          <span>MAIN TOPIC · FAIRNESS IN COLLABORATIVE LEARNING</span>
          <h3>{question}</h3>
        </section>
        <section className="lesson-sixteen-brainstorm">
          <h4>BRAINSTORM · Giving individual assignments with group projects</h4>
          <ol>
            <li><strong>Prevents free-riding behavior</strong><br />Each student has their own specific tasks.</li>
            <li><strong>Gives teachers accurate information</strong><br />Teachers can see what each student accomplished.</li>
          </ol>
        </section>
        {models.map((model, index) => (
          <Fragment key={model.label}>
            <section className="lesson-fourteen-student-tips" aria-label={`Model ${index + 1} quick tips`}>
              <h4>MODEL {index + 1} · QUICK TIPS</h4>
              <p>{studentTips[index].flow}</p>
              <ul>{studentTips[index].points.map((point) => <li key={point}>{point}</li>)}</ul>
            </section>
            <section className="abstract-answer-box">
              <span>{model.label}</span>
              <p>{model.text}</p>
            </section>
            <ModelNotes modelNumber={index + 1} />
          </Fragment>
        ))}
      </div>
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen lesson-sixteen" id="lesson-16-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 16 — Fairness in Group Projects</h2>
          <p className="material-version">Teacher’s Page 1 · Solution Clues 1–3</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "teacher" })}>Print teacher’s resource</button>
      </div>
      <a className="lesson-fourteen-strategy-link" href="#lesson-16-more-solutions">Teacher’s Page 2 · More Solution Clues →</a>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <TeacherClues start={0} end={3} />
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen lesson-sixteen lesson-fourteen-strategy lesson-sixteen-more" id="lesson-16-more-solutions">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 16 — Fairness in Group Projects</h2>
          <p className="material-version">Teacher’s Page 2 · Solution Clues 4–6</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "lesson-16-more" })}>Print teacher’s page 2</button>
      </div>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <TeacherClues start={3} end={6} />
    </section>
  </>;
}
