"use client";

import { printCurrentPage } from "../lib/print-material";

function printSpeaking(section: "student" | "teacher") {
  printCurrentPage({ key: "printSpeaking", value: section });
}

export default function LessonNineMaterial({ studentOnly = false }: { studentOnly?: boolean }) {
  const question = "Some people believe children should begin learning a foreign language at an early age. Do you agree or disagree?";
  const models = [
    { title: "TEMPLATE 1 – PERSONAL EXPERIENCE", paragraphs: [
      "I agree that children should begin learning a foreign language at an early age.",
      "From my experience, learning a language as a child makes it easier to develop communication skills.",
      "For example, I started learning English when I was in elementary school. At first, I learned simple words and expressions through songs and games. As I grew older, I became more comfortable speaking English because I had already become familiar with the language.",
      "Therefore, I believe that learning a foreign language early gives children a significant advantage."
    ], structure: "Opinion → personal experience → specific example → conclusion", clues: ["started learning English in elementary school", "simple words and expressions through songs and games", "became familiar with English and more comfortable speaking"] },
    { title: "TEMPLATE 2 – REFERENCE-BASED", paragraphs: [
      "I agree that children should begin learning a foreign language at an early age.",
      "According to research on language development, young children can become familiar with the sounds and patterns of a foreign language through regular exposure.",
      "For example, children who learn English through songs, stories, and everyday conversations may gradually develop better listening and speaking skills. As a result, they may feel more comfortable communicating in English as they grow older.",
      "Therefore, I believe that early language education gives children a significant advantage."
    ], structure: "Opinion → reference → example and result → conclusion", clues: ["research on language development", "regular exposure to sounds and patterns", "songs, stories, and everyday conversations", "better listening and speaking skills"] },
    { title: "TEMPLATE 3 – TWO REASONS", paragraphs: [
      "I agree that children should begin learning a foreign language at an early age.",
      "To begin with, young children can become familiar with a foreign language more naturally.",
      "In fact, they can learn new words and expressions through songs, games, and everyday conversations without feeling too much pressure.",
      "On top of that, early language education can help children develop confidence in communication.",
      "To be specific, children who regularly practise speaking a foreign language may feel more comfortable expressing themselves as they grow older.",
      "Therefore, I believe that learning a foreign language early is highly beneficial."
    ], structure: "Opinion → reason 1 + detail → reason 2 + detail → conclusion", clues: ["To begin with: become familiar with a language naturally", "In fact: songs, games, and everyday conversations without pressure", "On top of that: develop confidence in communication", "To be specific: regular speaking practice builds comfort"] }
  ];
  // Mark exact recurring language while preserving every original model sentence.
  const sharedPhrases = [
    "I agree that children should begin learning a foreign language at an early age.",
    "Therefore, I believe that", "learning a foreign language early",
    "gives children a significant advantage", "young children can",
    "become familiar with", "words and expressions through songs",
    "everyday conversations", "more comfortable", "early language education",
    "may feel", "as they grow older", "For example,"
  ].sort((a, b) => b.length - a.length);
  const sharedPattern = new RegExp(`(${sharedPhrases.map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const markSharedPhrases = (paragraph: string) => paragraph.split(sharedPattern).map((part, index) =>
    sharedPhrases.some(phrase => phrase.toLowerCase() === part.toLowerCase())
      ? <strong key={index} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{part}</strong>
      : part
  );
  return <>
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL SPEAKING INTERVIEW · THREE TEMPLATES</span><h2>Lesson 9 (Templates 1–3) — Three Templates</h2><p className="material-version">Student Page · Learning a Foreign Language</p></div><button onClick={() => printSpeaking("student")}>Print student page</button></div>
      <section className="abstract-question-box"><span>TOPIC QUESTION</span><h3>{question}</h3></section>
      <section className="abstract-homework"><span>KEYWORDS</span><p>Develop communication skills · simple words and expressions through songs and games · become familiar with the language · feel more comfortable speaking English as you grow older</p></section>
      <p className="instructions">Bold, underlined phrases appear in two or all three model answers.</p>
      {models.map(model => <section className="abstract-example" key={model.title}><div className="abstract-answer-box"><span>{model.title}</span>{model.paragraphs.map(paragraph => <p key={paragraph}>{markSharedPhrases(paragraph)}</p>)}</div></section>)}
    </section>
    {!studentOnly && <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-3-pre-lesson-teacher-resource">
      <div className="material-title-row"><div><span>TOEFL SPEAKING INTERVIEW · THREE TEMPLATES</span><h2>Lesson 9 (Templates 1–3) — Three Templates</h2><p className="material-version">Teacher’s Resource · Learning a Foreign Language</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <section className="abstract-question-box"><span>TOPIC QUESTION</span><h3>{question}</h3></section>
      <p className="instructions">Compare three ways to develop the same opinion. Ask students to identify the support in each answer, then use the keywords to practise the two-reason structure.</p>
      {models.map(model => <section className="abstract-homework" key={model.title}><span>{model.title}</span><p><strong>{model.structure}</strong></p><ul className="hyphen-clue-list">{model.clues.map(clue => <li key={clue}>{clue}</li>)}</ul></section>)}
      <section className="abstract-complete-template"><span>TEMPLATE 3 · SPEAKING FRAME</span><p>I agree / disagree that <strong>[main opinion]</strong>.<br />To begin with, <strong>[first reason]</strong>.<br />In fact, <strong>[supporting detail]</strong>.<br />On top of that, <strong>[second reason]</strong>.<br />To be specific, <strong>[explain how or why]</strong>.<br />Therefore, I believe that <strong>[restate your opinion]</strong>.</p></section>
    </section>}
  </>;
}

