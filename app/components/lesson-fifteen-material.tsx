"use client";

import { Fragment, useEffect, useState } from "react";
import { printCurrentPage } from "../lib/print-material";

const question = "Educators are concerned that online courses have lower levels of student engagement than in-person ones. What are one or two ways to increase student engagement in online courses?";

const models = [
  {
    "label": "MODEL ANSWER 1 · PERSONAL EXPERIENCE",
    "text": "I think teachers should include short small-group discussions in online courses. For example, when I took an online English class, I often lost focus because I only listened to the teacher. Then she started putting us in groups of three and giving each person a role, such as discussion leader or note-taker. Since everyone had something to contribute, I paid closer attention and spoke more often. I also felt more comfortable asking questions in a small group. This experience showed me that structured group activities can make students more actively involved in online lessons."
  },
  {
    "label": "MODEL ANSWER 2 · EXPLANATION",
    "text": "One effective way to increase engagement is to use short, structured group discussions. During a long online lecture, students can become passive listeners. Teachers can divide the class into small groups, give each group a clear question, and ask every student to contribute. For example, after explaining a topic, a teacher could ask students to discuss a related problem and report their ideas to the class. Having a specific task gives students a reason to listen carefully and organize their thoughts. It also creates opportunities to interact with classmates, which can make online learning more engaging."
  }
];

const teacherClues = [
  {
    title: "Small-group discussions with clear roles",
    explanation: [
      "Put students in groups of three; assign a leader, note-taker, and reporter.",
      "Give each group a clear question so everyone has something to contribute.",
      "Individual responsibility → more preparation, interaction, and participation."
    ],
    personalExperience: [
      "Before: I rarely spoke during my online English class.",
      "Change: My teacher made me the reporter in a small discussion group.",
      "Result: I listened carefully, prepared my ideas, and spoke more often."
    ]
  },
  {
    title: "Short quizzes with immediate feedback",
    explanation: [
      "Ask two or three low-pressure questions after each topic.",
      "Explain common mistakes immediately so students can check their understanding.",
      "Clear feedback → less confusion and more confidence to join the next activity."
    ],
    personalExperience: [
      "Before: I felt lost in an online science course and stopped participating.",
      "Change: My teacher added quick quizzes and reviewed our answers.",
      "Result: I understood my mistakes and felt ready to answer the next question."
    ]
  },
  {
    title: "Short lesson segments with response tasks",
    explanation: [
      "Divide a long lecture into brief sections, each followed by a small task.",
      "Ask students to write one takeaway or answer a question in the chat.",
      "Frequent response opportunities → sustained attention and active thinking."
    ],
    personalExperience: [
      "Before: I checked other websites during long online lectures.",
      "Change: The teacher paused after each short section for a chat response.",
      "Result: I focused on each section and contributed throughout the lesson."
    ]
  },
  {
    title: "Practical tasks connected to real life",
    explanation: [
      "Ask students to apply a lesson to a familiar problem, such as planning a budget.",
      "Use a shared document where students compare choices and explain decisions.",
      "A useful purpose and visible contributions → greater interest and involvement."
    ],
    personalExperience: [
      "Before: I found an online math lesson too abstract to discuss.",
      "Change: We planned a class-trip budget together in a shared spreadsheet.",
      "Result: I compared prices and actively explained my choices to classmates."
    ]
  },
  {
    title: "Chat and anonymous question options",
    explanation: [
      "Let students contribute through the chat or an anonymous question box.",
      "Read and respond to their ideas so quiet students know their input matters.",
      "Less pressure to speak on camera → more questions and wider participation."
    ],
    personalExperience: [
      "Before: I was nervous about turning on my microphone in an online class.",
      "Change: My teacher let us type questions and discussed them with the class.",
      "Result: I contributed more regularly and gradually became comfortable speaking."
    ]
  },
  {
    title: "Student choice of topics or tasks",
    explanation: [
      "Offer several topics or task formats that meet the same learning goal.",
      "Let students choose something related to their interests and share their work.",
      "Personal interest and ownership → more preparation and willingness to contribute."
    ],
    personalExperience: [
      "Before: I had little interest in our assigned online presentation topics.",
      "Change: My teacher let me choose a sports topic for the same speaking task.",
      "Result: I researched examples and volunteered to present my ideas."
    ]
  }
];

function ModelNotes({ modelNumber }: { modelNumber: number }) {
  const [notes, setNotes] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const inputId = `lesson-15-model-${modelNumber}-notes`;
  const storageKey = `toefl-speaking:lesson-15:model-${modelNumber}:notes`;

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
    "flow": "Solution → past problem → teacher’s action → my response → result",
    "points": [
      "Describe a time you lost focus in an online class and what the teacher changed.",
      "Show how the activity helped you pay attention and participate."
    ]
  },
  {
    "flow": "Solution → how it works → example → improved engagement",
    "points": [
      "Suggest a clear activity and explain what each student would do.",
      "Connect the activity to greater attention, interaction, or participation."
    ]
  }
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
  return <div className="lesson-fifteen-clues">
    {teacherClues.slice(start, end).map((clue, index) => (
      <section className="lesson-fifteen-clue" key={clue.title}>
        <h3>Clue {start + index + 1} · {clue.title}</h3>
        <div className="teacher-speaking-grid abstract-clue-grid">
          <section>
            <h4>Explanation</h4>
            <p>Action → student response → engagement</p>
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

export default function LessonFifteenMaterial() {
  return <>
    <section className="full-material speaking-material student-speaking analysis-speaking lesson-fourteen lesson-fifteen" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 15 — Student Engagement in Online Courses</h2>
          <p className="material-version">Student Page · Personal Experience &amp; Explanation</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "student" })}>Print student page</button>
      </div>
      <p className="instructions">Suggest one or two practical ways to increase student engagement. Explain how each solution would help.</p>
      <div className="abstract-example">
        <section className="abstract-question-box">
          <span>MAIN TOPIC · ENGAGEMENT IN ONLINE COURSES</span>
          <h3>{question}</h3>
        </section>
        <ModelAnswers withNotes />
      </div>
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen lesson-fifteen" id="lesson-15-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 15 — Student Engagement in Online Courses</h2>
          <p className="material-version">Teacher’s Page 1 · Solution Clues 1–3</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "teacher" })}>Print teacher’s resource</button>
      </div>
      <a className="lesson-fourteen-strategy-link" href="#lesson-15-alternative-solution">Teacher’s Page 2 · More Solution Clues →</a>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <TeacherClues start={0} end={3} />
    </section>
    <section className="full-material speaking-material teacher-speaking analysis-speaking lesson-fourteen lesson-fifteen lesson-fourteen-strategy lesson-fifteen-alternative" id="lesson-15-alternative-solution">
      <div className="material-title-row">
        <div>
          <span>QUESTION 4 · ANALYSIS</span>
          <h2>Lesson 15 — Student Engagement in Online Courses</h2>
          <p className="material-version">Teacher’s Page 2 · Solution Clues 4–6</p>
        </div>
        <button onClick={() => printCurrentPage({ key: "printSpeaking", value: "lesson-15-alternative" })}>Print teacher’s page 2</button>
      </div>
      <section className="abstract-question-box"><span>INTERVIEW QUESTION</span><h3>{question}</h3></section>
      <TeacherClues start={3} end={6} />
    </section>
  </>;
}
