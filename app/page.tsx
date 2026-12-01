"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LessonNineMaterial from "./components/lesson-nine-material";
import LessonFourteenMaterial from "./components/lesson-fourteen-material";
import LessonFifteenMaterial from "./components/lesson-fifteen-material";
import LessonSixteenMaterial from "./components/lesson-sixteen-material";
import { preparePrintPage, printCurrentPage, readPrintRequest } from "./lib/print-material";

type Catalog = "Literature" | "TOEFL" | "SAT";
type Level = "Basic" | "Intermediate" | "Upper Intermediate" | "Advanced";

type Resource = {
  catalog: Catalog;
  subcategory: string;
  title: string;
  detail: string;
  meta: string;
  level?: Level;
  questionType?: "Analysis";
  contentKey?: string;
  accent: string;
};

const subcategories: Record<Catalog, string[]> = {
  Literature: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
  TOEFL: ["All", "Vocabulary", "Discussion Writing", "Email Writing", "Speaking", "Teacher Materials"],
  SAT: ["All", "Writing & Grammar", "Reading", "Teacher Materials"],
};

const resources: Resource[] = [
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 7 Vocabulary", detail: "Ten higher-level words connected to Chapter 7: The Westing Game", meta: "Study material", contentKey: "Ch7 Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 7 Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Ch7 Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 7 Quiz", detail: "Five-choice comprehension and literature questions about the will and paired heirs", meta: "10 questions", contentKey: "Ch7 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 7 Short Answer", detail: "Numbered literal and inferential questions answered with Chapter 7 evidence", meta: "3 questions", contentKey: "Ch7 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 7 Essay", detail: "Numbered literary and discussion prompts about competition, identity, and clues", meta: "7 prompts", contentKey: "Ch7 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Chapter 7 Teacher Materials", detail: "Chapter 7 answer keys, sample answers, explanations, and teaching notes", meta: "Teacher only", contentKey: "Ch7 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Vocabulary List", detail: "Ten advanced Chapter 8 words with English definitions and Korean meanings", meta: "Study material", contentKey: "Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Quiz", detail: "Five-choice comprehension and literature questions for each chapter", meta: "10 questions", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Short Answer", detail: "Literal and inferential questions answered with details from Chapter 8", meta: "3 questions", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Essay", detail: "Literary and discussion prompts about Chapter 8 characters, themes, and evidence", meta: "7 prompts", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Teacher Materials", detail: "Chapter 8 answer keys, explanations, model answers, and teaching notes", meta: "Teacher only", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 9 Vocabulary", detail: "Ten higher-level words connected to Chapter 9: Lost and Found", meta: "Study material", contentKey: "Ch9 Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 9 Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Ch9 Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 9 Quiz", detail: "Five-choice comprehension and literature questions for Lost and Found", meta: "10 questions", contentKey: "Ch9 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 9 Short Answer", detail: "Literal and inferential questions answered with evidence from Chapter 9", meta: "3 questions", contentKey: "Ch9 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 9 Essay", detail: "Literary and discussion prompts about secrecy, manipulation, and trust", meta: "7 prompts", contentKey: "Ch9 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Chapter 9 Teacher Materials", detail: "Chapter 9 answer keys, sample answers, explanations, and teaching notes", meta: "Teacher only", contentKey: "Ch9 Teacher Materials", accent: "purple" },

  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Basic", detail: "Essential academic words with simple definitions and Korean meanings", meta: "20 words", level: "Basic", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Intermediate", detail: "Academic words with definitions, Korean meanings, and guided practice", meta: "25 words", level: "Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Upper Intermediate", detail: "Higher-level academic vocabulary with context and usage practice", meta: "25 words", level: "Upper Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 1 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 1", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 2 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 2 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 2", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 3 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 3 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 3", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 4 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 4 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 4", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 5 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 5", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 6 · List, Questions & Answers", detail: "Thirty advanced words, a complete student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 6", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 7 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 7", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 8 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 8", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 9 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 9", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 10 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 10", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 11 · List, Questions & Answers", detail: "Thirty advanced words and phrases, five useful combinations, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 11", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 1–3", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 1-3", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 4–6", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 4-6", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 7–10", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 7-10", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 1 – Environment", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Environment Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 2 – Learning Languages", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Learning Languages Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 3 – Technology", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Technology Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 4 – Multiculturalism", detail: "Two interview questions with student planning space and complete teacher clues", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Multiculturalism Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 5 – Preference Questions", detail: "Environment and technology preference questions together, with student clues and useful endings", meta: "Two questions · one student page", level: "Intermediate", contentKey: "TOEFL Speaking Preference Questions", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 1 (Template 1) — Dress Codes", detail: "A complete Question 3 response template, example answer, and separate teacher clues about dress codes and clothing freedom", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Upper Intermediate Abstract Lesson 1", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 2 (Template 1) — Remote Teamwork", detail: "A Question 3 lesson about remote teamwork, with a response structure, model answer, recording homework, and teacher clues", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Upper Intermediate Abstract Lesson 2", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 3 (Template 1) — Technology and Independence", detail: "An abstract-question lesson about technology and independence, with a model answer, creativity homework, and teacher clues", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 1 Lesson 3", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 4 (Template 1) — Eco-Friendly Products", detail: "An opinion-and-prediction lesson about eco-friendly products, with a model answer, practice, recording homework, and teacher clues", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 1 Lesson 4", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 5 (Template 2) — Education and Conflict Resolution", detail: "A reference-based speaking lesson about public-school funding, online education, and professional help with conflicts", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 2 Lesson 3", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 6 (Template 2) — Payments, Careers and Decisions", detail: "A reference-based speaking lesson about digital payments, career opportunities at large companies, and quick decision-making", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 2 Lesson 4", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 7 (Template 2) — Musical-Instrument Education", detail: "A reference-based speaking template with useful source expressions, a musical-education model answer, recording homework, and teacher clues", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 2 Lesson 1", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 8 (Template 2) — Language Learning and Healthy Sleep", detail: "A reference-based speaking lesson about learning languages, sleep, and smartphone use, with model answers and both-side teacher clues", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 2 Lesson 2", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 9 (Templates 1–3) — Three Templates", detail: "Compare personal experience, reference-based support, and two reasons using one foreign-language-learning topic", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 3 Pre-Lesson", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 10 (Template 3) — Daily Routine", detail: "Develop two reasons with To begin with and On top of that; daily routines, sleep schedules, and stress relief", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 3 Lesson 1", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 11 (Template 3) — Cleaning Services", detail: "Two reasons with details: cleaning services, outdoor activities, and personalised advertising", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 3 Lesson 2", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 12 (Template 3) — E-books", detail: "Two reasons with details: e-books and the environment, premium brands, and advertising", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Template 3 Lesson 3", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 13 — Health, Culture and Independence", detail: "Processed foods, traditional and contemporary culture, and moving out of the family home", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Lesson 13", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 14 — A Tutor’s Main Role", detail: "Analysis: compare immediate test preparation with long-term study skills using explanation and personal-experience model answers", meta: "Student page + teacher’s resource", level: "Upper Intermediate", questionType: "Analysis", contentKey: "TOEFL Speaking Lesson 14", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 15 — Student Engagement in Online Courses", detail: "Analysis: suggest practical ways to increase engagement in online courses, with personal-experience and explanation model answers", meta: "Student page + teacher’s resources", level: "Upper Intermediate", questionType: "Analysis", contentKey: "TOEFL Speaking Lesson 15", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Lesson 16 — Fairness in Group Projects", detail: "Analysis: ensure fairness in collaborative learning, with the original brainstorm, student models, and explanation and personal-experience teacher clues", meta: "Student page + teacher’s resources", level: "Upper Intermediate", questionType: "Analysis", contentKey: "TOEFL Speaking Lesson 16", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "Advanced Level – Lesson 1", detail: "An abstract-question lesson about traditional and contemporary culture, with a complete template, model answer, recording homework, and teacher clues", meta: "Student page + teacher’s resource", level: "Advanced", contentKey: "TOEFL Speaking Upper Intermediate Abstract Lesson 3", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Basic", detail: "Simple opinion paragraphs with sentence frames and guided organization", meta: "Guided writing", level: "Basic", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Agreement 1", detail: "Basic agreement practice using Topics 1–10 from Discussion and Practice, with a student structure and teacher sample essays", meta: "Student practice + teacher samples", level: "Basic", contentKey: "TOEFL Writing Agreement 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Intermediate", detail: "Clear positions with reasons, examples, and academic transitions", meta: "Paragraph practice", level: "Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Class Note", detail: "A Tab 9 class note on connecting agreement, counterargument, evaluation, and practical solutions", meta: "Concept + process + models", level: "Intermediate", contentKey: "TOEFL Writing Incorporating", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 1: Work from Home", detail: "An intermediate Academic Discussion task with Template 1, separate student and teacher pages, idea clues, and a model response", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 2: Free Public Transportation", detail: "An intermediate Academic Discussion task about free buses and trains, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 2", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Lesson 3: Improving the Education System", detail: "An intermediate Academic Discussion task comparing teacher training and hiring more teachers, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 3", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Upper Intermediate", detail: "Developed academic discussion responses with logical support", meta: "Timed response", level: "Upper Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 1 – University Spending", detail: "A student page, a separate sample-essay page, and a teacher page with clues, useful expressions, and the original Tab 6 essay", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing University Spending", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 2 – Animals in Zoos", detail: "A student page, a separate sample-essay page, and a teacher page with clues, useful expressions, and the original Tab 7 essays", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing Animals in Zoos", accent: "green" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 1 – Volunteer Club Invitation", detail: "A seven-minute email task with a step-by-step writing form, useful expressions, and Level 1 and Level 2 sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 1", detail: "A trip-recommendation email task with a student writing form, travel clues, and two sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 2", detail: "A restaurant-recommendation email task with a student writing form, useful clues, and Level 2 and Level 3 samples", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 2", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Advanced", detail: "Nuanced arguments with precise vocabulary and sophisticated support", meta: "Advanced response", level: "Advanced", accent: "green" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Basic", detail: "Basic-level answer keys, model responses, lesson notes, and teaching tips", meta: "Teacher only", level: "Basic", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Intermediate", detail: "Intermediate answer keys, model responses, scoring notes, and lesson plans", meta: "Teacher only", level: "Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Upper Intermediate", detail: "Upper-intermediate answer keys, models, scoring notes, and class plans", meta: "Teacher only", level: "Upper Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Advanced", detail: "Advanced model responses, detailed explanations, rubrics, and lesson plans", meta: "Teacher only", level: "Advanced", accent: "purple" },

  { catalog: "SAT", subcategory: "Writing & Grammar", title: "SAT · Writing & Grammar", detail: "Practice with sentence boundaries, transitions, usage, and rhetorical skills", meta: "Practice set", accent: "coral" },
  { catalog: "SAT", subcategory: "Reading", title: "SAT · Reading", detail: "Short passages with comprehension, evidence, inference, and vocabulary questions", meta: "Reading set", accent: "blue" },
  { catalog: "SAT", subcategory: "Teacher Materials", title: "SAT · Teacher Materials", detail: "Answer keys, explanations, lesson notes, and printable materials", meta: "Teacher only", accent: "purple" },
];

const agreementLessonTopics = [
  {
    topic: "Should AI Be Allowed in Schools?",
    name: "Sarah",
    opinion: "I think AI should be allowed in schools because it can provide immediate feedback to students. For example, students can quickly identify and correct their mistakes while studying. As a result, they can improve more efficiently.",
    sample: "I agree with Sarah’s idea because AI can provide immediate feedback to students. To be specific, students can see and correct their mistakes while they are studying. For example, a student who has trouble with grammar can use AI to find an error and learn the correct form. As a result, students can improve more efficiently.",
  },
  {
    topic: "Should Students Receive Grades?",
    name: "Michael",
    opinion: "I believe students should receive grades because they help students understand their progress. For example, a low grade can show students which subjects need more attention. As a result, students can set goals and improve.",
    sample: "I agree with Michael’s idea because grades help students understand their progress. To explain, grades can show students which subjects they need to study more. For example, a low math grade may encourage a student to review difficult concepts or ask the teacher for help. For this reason, grades can help students set goals and improve.",
  },
  {
    topic: "Should Remote Work Continue?",
    name: "Emma",
    opinion: "I support remote work because it gives employees more flexibility. For example, workers can spend less time commuting and more time with their families. As a result, they may have a better work-life balance.",
    sample: "I agree with Emma’s idea because remote work gives employees more flexibility. To be specific, workers can save commuting time and manage their daily schedules more easily. For example, a parent who works from home may have more time to prepare dinner and care for their children. As a result, employees may have a better work-life balance.",
  },
  {
    topic: "Is Homework Beneficial?",
    name: "Daniel",
    opinion: "I think homework is beneficial because regular practice reinforces classroom learning. For example, students can review important concepts after school. As a result, they are more likely to remember what they have learned.",
    sample: "I agree with Daniel’s idea because homework gives students regular practice. To explain, reviewing a lesson at home helps students remember important concepts from class. For example, completing a few math problems after school can help students understand a new formula. As a result, students are more likely to remember what they have learned.",
  },
  {
    topic: "Should Schools Require Community Service?",
    name: "Olivia",
    opinion: "I believe community service should be required because it teaches responsibility. For example, students can volunteer at local organizations and learn to help others. As a result, they become more caring members of society.",
    sample: "I agree with Olivia’s idea because community service teaches students responsibility. To be specific, students learn to use their time and effort to support other people. For example, they can volunteer at a local food bank or help clean a neighborhood park. As a result, they can become more caring members of society.",
  },
  {
    topic: "Should Autonomous Public Transit Be Introduced?",
    name: "Ryan",
    opinion: "I support autonomous public transit because it can improve safety. For example, technology does not become tired or distracted while operating vehicles. As a result, public transportation could become safer.",
    sample: "I agree with Ryan’s idea because autonomous public transit can improve safety. To explain, technology does not become tired or distracted while operating a vehicle. For example, an autonomous bus can use sensors to notice obstacles and stop quickly. As a result, public transportation could become safer for passengers.",
  },
  {
    topic: "Should University Education Be Free?",
    name: "Sophia",
    opinion: "I think university education should be free because everyone deserves equal opportunities. For example, students from low-income families could continue their education without financial stress. As a result, more people could achieve their goals.",
    sample: "I agree with Sophia’s idea because everyone deserves an equal opportunity to attend university. To be specific, high tuition fees can prevent capable students from continuing their education. For example, students from low-income families could study without worrying about large loans. As a result, more people could achieve their academic and career goals.",
  },
  {
    topic: "Should Social Media Be Restricted for Teenagers?",
    name: "Ethan",
    opinion: "I believe social media can be beneficial because it helps people stay connected. For example, teenagers can communicate with friends and share ideas online. As a result, they can maintain important relationships.",
    sample: "I agree with Ethan’s idea because social media helps teenagers stay connected. To explain, online communication can help them maintain friendships when they cannot meet in person. For example, teenagers can share messages and ideas with friends who live far away. As a result, they can maintain important relationships.",
  },
  {
    topic: "Should Zoos Continue to Exist?",
    name: "Grace",
    opinion: "I support zoos because they help protect endangered animals. For example, some zoos participate in breeding programs to increase animal populations. As a result, certain species may avoid extinction.",
    sample: "I agree with Grace’s idea because zoos can help protect endangered animals. To be specific, well-managed zoos provide safe habitats and support breeding programs. For example, zoo experts can care for animals whose populations are very small in the wild. As a result, certain species may avoid extinction.",
  },
  {
    topic: "Should Governments Spend Money on Space Exploration?",
    name: "Chloe",
    opinion: "I think governments should spend money on space exploration because it can lead to important discoveries. For example, space research can create new technology that is useful in daily life. As a result, society can benefit from scientific progress.",
    sample: "I agree with Chloe’s idea because space exploration can lead to useful discoveries. To be specific, scientists develop new tools and technology while studying space. For example, space research has helped improve satellites used for weather forecasts and communication. As a result, investing in space exploration can benefit people’s daily lives.",
  },
];

const vocabulary = [
  ["stenography", "a system of writing rapidly by using special symbols", "속기술"],
  ["transcription", "a written copy of spoken words or another text", "필사본, 기록"],
  ["indispensable", "so important or useful that it cannot be replaced", "필수적인"],
  ["collusion", "secret cooperation for an illegal or dishonest purpose", "공모, 결탁"],
  ["corroborate", "to provide evidence that confirms a statement or theory", "입증하다, 확증하다"],
  ["reticent", "unwilling to reveal thoughts, feelings, or information", "말을 아끼는, 과묵한"],
  ["incriminate", "to make someone appear guilty of a crime or wrongdoing", "죄를 씌우다, 연루시키다"],
  ["clandestine", "kept secret because it is improper or unlawful", "은밀한, 비밀의"],
  ["subterfuge", "a deceptive strategy used to hide a true purpose", "속임수, 계략"],
  ["retribution", "punishment given in return for a wrong or harmful act", "응징, 보복"],
];

const toeflDay1Vocabulary = [
  ["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다, 지지자"],
  ["amplify", "확대하다, 증폭시키다"], ["autonomous", "자율적인"], ["bolster", "강화하다, 북돋우다"],
  ["causal", "인과 관계의"], ["corroborate", "입증하다, 확증하다"], ["crucial", "결정적인, 매우 중요한"],
  ["cumulative", "누적되는"], ["deliberate", "신중한, 의도적인"], ["detrimental", "해로운"],
  ["discern", "식별하다, 알아차리다"], ["disseminate", "널리 퍼뜨리다"], ["dominant", "지배적인, 우세한"],
  ["explicit", "명백한, 명시적인"], ["facilitate", "촉진하다, 용이하게 하다"], ["formidable", "감당하기 어려운, 강력한"],
  ["inevitable", "불가피한"], ["innovative", "혁신적인"], ["integral", "필수적인, 완전한 일부를 이루는"],
  ["justify", "정당화하다"], ["legitimate", "정당한, 합법적인"], ["mandatory", "의무적인"],
  ["nuanced", "미묘한 차이가 있는"], ["objective", "객관적인, 목표"], ["prevalent", "널리 퍼진"],
  ["prospective", "장래의, 예상되는"], ["rigorous", "엄격한, 철저한"], ["synthesize", "종합하다"],
];

const toeflDay1Phrases = [
  ["adverse effects", "부정적인 영향"], ["advocate a policy", "정책을 옹호하다"],
  ["corroborate the evidence", "증거를 확증하다"], ["facilitate learning", "학습을 촉진하다"],
  ["rigorous analysis", "철저한 분석"],
];

const advancedDaySets = {
  2: {
    vocabulary: [
      ["ambiguous", "모호한"], ["arbitrary", "임의적인, 제멋대로의"], ["coherent", "일관성 있는"],
      ["compelling", "설득력 있는"], ["conventional", "전통적인, 관습적인"], ["discrepancy", "차이, 불일치"],
      ["empirical", "경험적, 실증적인"], ["enhance", "향상시키다"], ["exacerbate", "악화시키다"],
      ["feasible", "실행 가능한"], ["fluctuate", "변동하다"], ["hypothesis", "가설"], ["inherent", "내재된, 타고난"],
      ["intrinsic", "본질적인, 내재적인"], ["marginal", "미미한, 주변적인"], ["mitigate", "완화하다"],
      ["paradigm", "전형, 사고의 틀"], ["persistent", "지속적인"], ["plausible", "그럴듯한, 타당한"],
      ["preliminary", "예비의, 초기의"], ["profound", "깊은, 심오한"], ["prominent", "두드러진, 저명한"],
      ["radical", "급진적인, 근본적인"], ["refine", "개선하다, 정제하다"], ["resilient", "회복력 있는"],
      ["scrutinize", "면밀히 조사하다"], ["subsequent", "그 이후의"], ["substantial", "상당한, 중요한"],
      ["valid", "타당한, 유효한"], ["viable", "실행 가능한, 생존 가능한"],
    ],
    phrases: [["empirical evidence", "실증적 증거"], ["mitigate the impact", "영향을 완화하다"], ["a plausible explanation", "그럴듯한 설명"], ["scrutinize the data", "자료를 면밀히 조사하다"], ["subsequent research", "이후의 연구"]],
  },
  3: {
    vocabulary: [
      ["accumulate", "축적하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["analogous", "유사한, 비슷한"],
      ["ascertain", "확인하다, 알아내다"], ["coherent", "일관성 있는"], ["coincide", "동시에 일어나다, 일치하다"],
      ["collapse", "붕괴하다"], ["commence", "시작하다"], ["compensate", "보상하다"], ["constrain", "제한하다"],
      ["contradict", "모순되다"], ["conventional", "전통적인, 관습적인"], ["decline", "감소하다"],
      ["derive", "얻다, 유래하다"], ["detect", "감지하다, 발견하다"], ["deviate", "벗어나다"],
      ["encounter", "마주치다, 접하다"], ["exert", "행사하다, 가하다"], ["fluctuate", "변동하다"],
      ["imply", "암시하다"], ["impose", "부과하다, 강요하다"], ["incorporate", "포함하다, 통합하다"],
      ["indicate", "나타내다, 보여주다"], ["infer", "추론하다"], ["intervene", "개입하다"],
      ["manipulate", "조작하다"], ["modify", "수정하다, 변경하다"], ["negligible", "무시할 만한"], ["obtain", "얻다"],
    ],
    phrases: [["accumulate evidence", "증거를 축적하다"], ["allocate resources", "자원을 할당하다"], ["contradict a theory", "이론과 모순되다"], ["exert influence", "영향력을 행사하다"], ["infer meaning", "의미를 추론하다"]],
  },
  4: {
    vocabulary: [
      ["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"],
      ["aggregate", "합계, 집합체"], ["amend", "수정하다"], ["anticipate", "예상하다"], ["apparent", "명백한, 분명한"],
      ["bias", "편견, 편향"], ["clarify", "명확히 하다"], ["comparable", "비교할 만한"], ["complement", "보완하다"],
      ["comprehensive", "포괄적인"], ["conceive", "생각해 내다"], ["consensus", "합의"], ["contradict", "모순되다"],
      ["controversy", "논란"], ["criterion", "기준"], ["deduct", "빼다, 공제하다"], ["deteriorate", "악화되다"],
      ["dimension", "측면, 차원"], ["displace", "대체하다, 이동시키다"], ["diverse", "다양한"], ["eliminate", "제거하다"],
      ["equivalent", "동등한"], ["exceed", "초과하다"], ["exploit", "활용하다, 착취하다"], ["fundamental", "근본적인"],
      ["generate", "발생시키다, 만들어 내다"], ["hierarchy", "계층, 위계"],
    ],
    phrases: [["abolish a system", "제도를 폐지하다"], ["apparent reason", "명백한 이유"], ["reach a consensus", "합의에 도달하다"], ["exceed expectations", "기대를 초과하다"], ["fundamental principle", "근본 원칙"]],
  },
} as const;

const toeflDay5Vocabulary = [
  ["adapt", "적응하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["alter", "바꾸다, 변경하다"],
  ["analyze", "분석하다"], ["apparent", "명백한, 분명한"], ["approximate", "대략적인"], ["assess", "평가하다"],
  ["attribute", "원인으로 여기다"], ["beneficial", "유익한"], ["capacity", "능력, 수용력"], ["cease", "중단되다, 멈추다"],
  ["circumstance", "상황"], ["coincide", "동시에 일어나다, 일치하다"], ["compensate", "보상하다"],
  ["component", "구성 요소"], ["considerable", "상당한"], ["consist", "구성되다"], ["constant", "지속적인, 끊임없는"],
  ["contribute", "기여하다"], ["conventional", "전통적인, 관습적인"], ["derive", "얻다, 유래하다"],
  ["detect", "감지하다, 발견하다"], ["diminish", "줄어들다, 약화시키다"], ["distinguish", "구별하다"],
  ["emerge", "나타나다"], ["enhance", "향상시키다"], ["establish", "설립하다, 확립하다"],
  ["estimate", "추정하다"], ["evaluate", "평가하다"],
];

const toeflDay5Phrases = [
  ["adapt to change", "변화에 적응하다"], ["allocate resources", "자원을 할당하다"],
  ["assess the impact", "영향을 평가하다"], ["contribute to development", "발전에 기여하다"],
  ["establish a connection", "관련성을 확립하다"],
];

const toeflDay6Vocabulary = [
  ["abate", "약해지다, 감소하다"], ["anomalous", "이례적인, 변칙적인"], ["articulate", "명확히 표현하다"],
  ["circumvent", "우회하다, 피하다"], ["compatible", "양립할 수 있는"], ["contingent", "~에 달려 있는, 조건부의"],
  ["converge", "한곳으로 모이다, 수렴하다"], ["credible", "신뢰할 수 있는"], ["delineate", "상세히 설명하다, 윤곽을 그리다"],
  ["diminish", "감소시키다, 줄어들다"], ["discrete", "별개의, 분리된"], ["distort", "왜곡하다"],
  ["elucidate", "명확히 설명하다"], ["encompass", "포함하다, 아우르다"], ["foster", "촉진하다, 육성하다"],
  ["impartial", "공정한, 편견 없는"], ["impede", "방해하다, 지연시키다"], ["invoke", "언급하다, 적용하다"],
  ["latent", "잠재된, 숨어 있는"], ["obsolete", "더 이상 사용되지 않는, 구식의"], ["pervasive", "널리 퍼져 있는"],
  ["reconcile", "조화시키다, 화해시키다"], ["redundant", "불필요한, 중복되는"], ["salient", "가장 두드러진, 중요한"],
  ["skeptical", "회의적인, 의심하는"], ["sporadic", "간헐적인, 산발적인"], ["stringent", "엄격한, 까다로운"],
  ["tentative", "잠정적인, 확실하지 않은"], ["undermine", "약화시키다, 훼손하다"], ["validate", "입증하다, 타당성을 확인하다"],
];

const toeflDay6Phrases = [
  ["articulate an idea", "생각을 명확히 표현하다"],
  ["foster development", "발전을 촉진하다"],
  ["impede progress", "진전을 방해하다"],
  ["a pervasive influence", "널리 퍼진 영향"],
  ["validate the results", "결과의 타당성을 확인하다"],
];

const toeflDay7Vocabulary = [
  ["acquiesce", "마지못해 동의하다, 묵인하다"], ["augment", "증가시키다, 증대하다"],
  ["coalesce", "합쳐지다, 하나가 되다"], ["concede", "인정하다, 양보하다"],
  ["concurrent", "동시에 일어나는"], ["confer", "상의하다, 부여하다"],
  ["conspicuous", "눈에 잘 띄는"], ["constitute", "구성하다, ~에 해당하다"],
  ["deplete", "고갈시키다"], ["diffuse", "퍼뜨리다, 확산시키다"],
  ["dissent", "반대하다, 의견 차이"], ["elicit", "이끌어 내다"],
  ["enduring", "오래 지속되는"], ["entail", "수반하다, 필요로 하다"],
  ["equivocal", "애매한, 명확하지 않은"], ["formulate", "만들어 내다, 공식화하다"],
  ["impetus", "자극, 추진력"], ["inhibit", "억제하다, 방해하다"],
  ["innate", "타고난, 선천적인"], ["integrity", "진실성, 완전성"],
  ["mediate", "중재하다"], ["perpetuate", "지속시키다"],
  ["pertinent", "관련 있는, 적절한"], ["predominant", "지배적인, 가장 두드러진"],
  ["reciprocal", "상호 간의"], ["replenish", "보충하다, 다시 채우다"],
  ["subordinate", "하위의, 종속된"], ["transient", "일시적인, 단기 체류의"],
  ["ubiquitous", "어디에나 있는"], ["unprecedented", "전례 없는"],
];

const toeflDay7Phrases = [
  ["augment capacity", "능력을 증대하다"],
  ["elicit a response", "반응을 이끌어 내다"],
  ["inhibit growth", "성장을 억제하다"],
  ["pertinent evidence", "관련 있는 증거"],
  ["unprecedented change", "전례 없는 변화"],
];

const toeflDay8Vocabulary = [
  ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["prolonged", "장기간의, 오래 지속되는"],
  ["pollination", "수분 (꽃가루받이)"], ["epidemic", "유행병, 급속한 확산"], ["infectious", "전염성의"],
  ["catalyst", "촉매, 변화의 계기"], ["profound", "깊은, 심오한"], ["intuition", "직관"],
  ["divert", "방향을 바꾸다, 전환하다"], ["linear", "직선의, 선형적인"], ["vertical", "수직의"],
  ["wear away", "닳아 없어지다, 침식되다"], ["erode", "침식하다, 약화시키다"], ["conservation", "보존, 보호"],
  ["postulate", "가정하다, 이론으로 제시하다"], ["surrender", "포기하다, 항복하다"], ["alternative", "대안, 대체 가능한"],
  ["forgo", "포기하다, 삼가다"], ["trade-off", "절충, 상충 관계"], ["sacrifice", "희생하다, 희생"],
  ["figure out", "이해하다, 해결하다"], ["traffic congestion", "교통 혼잡"], ["obstacle", "장애물"],
  ["radiate", "방출하다, 퍼져 나가다"], ["authority", "권위, 당국"], ["liberty", "자유"],
  ["textile", "직물, 섬유"], ["altitude", "고도"], ["humidity", "습도"],
];

const toeflDay8Phrases = [
  ["exacerbate a problem", "문제를 악화시키다"],
  ["a profound effect", "깊은 영향"],
  ["environmental conservation", "환경 보존"],
  ["a viable alternative", "실행 가능한 대안"],
  ["overcome an obstacle", "장애물을 극복하다"],
];

const toeflDay9Vocabulary = [
  ["humanism", "인문주의, 인간 중심주의"], ["decipher", "해독하다, 의미를 알아내다"], ["acquisition", "습득, 획득"],
  ["babble", "옹알이하다; 알아듣기 어렵게 말하다"], ["predisposition", "성향, 소인"], ["folklore", "민간 설화, 민속 문화"],
  ["ethnic", "민족의, 종족의"], ["heritage", "유산, 전통"], ["replicate", "복제하다, 재현하다"],
  ["bold", "대담한, 선명한"], ["collective", "집단의, 공동의"], ["notion", "개념, 생각"],
  ["norm", "규범, 일반적인 기준"], ["inherently", "본질적으로"], ["alignment", "조정, 일치, 정렬"],
  ["discrepancy", "불일치, 차이"], ["pivotal", "중추적인, 매우 중요한"], ["assess", "평가하다"],
  ["utility", "유용성, 효용"], ["budget", "예산"], ["intermittent", "간헐적인"],
  ["volatile", "변동이 심한, 불안정한"], ["residue", "잔여물, 잔류물"], ["disposal", "처리, 폐기"],
  ["hail", "우박"], ["updraft", "상승 기류"], ["droplet", "작은 물방울"],
  ["remnant", "잔해, 남은 부분"], ["fundamental", "근본적인, 필수적인"], ["genetic modification", "유전자 변형"],
];

const toeflDay9Phrases = [
  ["cultural heritage", "문화유산"], ["replicate the results", "결과를 재현하다"],
  ["a pivotal role", "중추적인 역할"], ["assess the utility", "유용성을 평가하다"],
  ["genetic modification", "유전자 변형"],
];

const toeflDay10Vocabulary = [
  ["virtually", "사실상, 거의"], ["medium", "매체, 수단; 중간의"], ["delineate", "상세히 설명하다, 윤곽을 나타내다"],
  ["tangible", "유형의, 명백한"], ["artifact", "인공물, 유물"], ["frequency", "빈도; 주파수"],
  ["wavelength", "파장"], ["celestial", "천체의, 하늘의"], ["compress", "압축하다"],
  ["complement", "보완하다; 보완물"], ["generalizability", "일반화 가능성"], ["consumption", "소비, 소모"],
  ["demolition", "철거, 파괴"], ["cognitive", "인지의, 인지적인"], ["extraterrestrial", "외계의; 외계 생명체"],
  ["demographics", "인구 통계, 인구 특성"], ["phenomenon", "현상"], ["suppression", "억제, 진압"],
  ["entitle", "자격을 주다, 권리를 부여하다"], ["foster", "촉진하다, 육성하다"], ["abuse", "남용하다; 학대하다"],
  ["discrimination", "차별; 구별"], ["uphold", "지지하다, 유지하다"], ["vibrant", "활기찬, 생동감 있는"],
  ["sustainability", "지속 가능성"], ["pesticide", "살충제, 농약"], ["yield", "산출하다; 생산량"],
  ["chronic", "만성적인, 장기간 지속되는"], ["flourish", "번성하다, 잘 자라다"], ["rationality", "합리성"],
];

const toeflDay10Phrases = [
  ["a tangible benefit", "명백한 이점"], ["cognitive development", "인지 발달"],
  ["uphold a principle", "원칙을 지키다"], ["environmental sustainability", "환경적 지속 가능성"],
  ["increase crop yield", "작물 생산량을 늘리다"],
];

const toeflDay11Vocabulary = [
  ["sophisticated", "정교한, 세련된"], ["nocturnal", "야행성의, 밤에 활동하는"], ["exceptional", "뛰어난, 예외적인"],
  ["swiftly", "신속하게, 빠르게"], ["mechanism", "기제, 작동 원리"], ["secrete", "분비하다"],
  ["bloodstream", "혈류"], ["surge", "급증하다; 급증"], ["enrollment certification", "재학 증명서, 등록 증명서"],
  ["registrar", "학적 담당자, 등록 담당관"], ["appliance", "가전제품, 기기"], ["retail outlet", "소매점, 판매점"],
  ["amenity", "편의 시설"], ["pleasant", "쾌적한, 기분 좋은"], ["commitment", "약속, 헌신"],
  ["alternative", "대안; 대체 가능한"], ["thorough", "철저한, 면밀한"], ["windowsill", "창턱"],
  ["outstanding balance", "미지불 잔액"], ["installation", "설치"], ["designated", "지정된"],
  ["possession", "소유, 소지품"], ["destination", "목적지"], ["be on hand", "준비되어 있다, 가까이에 있다"],
  ["headquarters", "본사, 본부"], ["representative", "대표자, 담당자"], ["cozy", "아늑한"],
  ["inspection", "점검, 검사"], ["exclusive", "독점적인, 전용의"], ["receptionist", "접수 담당자"],
];

const toeflDay11Phrases = [
  ["a sophisticated mechanism", "정교한 작동 원리"], ["enter the bloodstream", "혈류로 들어가다"],
  ["an outstanding balance", "미지불 잔액"], ["a designated area", "지정된 구역"],
  ["conduct an inspection", "점검을 실시하다"],
];

const reviewTests = {
  "1-3": {
    partA: [["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다; 옹호자"], ["amplify", "증폭시키다"], ["autonomous", "자율적인"], ["ambiguous", "모호한"], ["compelling", "설득력 있는"], ["empirical", "경험적, 실증적인"], ["accumulate", "축적하다"], ["allocate", "할당하다"]],
    partB: [["강화하다, 북돋우다", "bolster"], ["인과 관계의", "causal"], ["확증하다, 뒷받침하다", "corroborate"], ["결정적인, 매우 중요한", "crucial"], ["불일치, 차이", "discrepancy"], ["실행 가능한", "feasible"], ["완화하다", "mitigate"], ["회복력 있는", "resilient"], ["유사한, 비슷한", "analogous"], ["확인하다, 알아내다", "ascertain"]],
    bank: ["adjacent", "coherent", "coincide", "collapse", "constrain", "derive", "detect", "encounter", "exacerbate", "exert", "fluctuate", "hypothesis", "inherent", "plausible", "scrutinize"],
    blanks: [["A strong academic essay should present a __________ argument from beginning to end.", "coherent"], ["A shortage of clean water may __________ existing health problems.", "exacerbate"], ["Temperatures can __________ greatly between day and night in the desert.", "fluctuate"], ["The researchers developed a __________ before collecting the data.", "hypothesis"], ["Editors must __________ every source before publishing the report.", "scrutinize"], ["The laboratory is located in a building __________ to the library.", "adjacent"], ["The two historical events happened to __________ in the same year.", "coincide"], ["Limited funding may __________ the scope of the research project.", "constrain"], ["Many English words __________ from Latin or Greek roots.", "derive"], ["The instrument can __________ very small changes in air pressure.", "detect"]],
  },
  "4-6": {
    partA: [["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"], ["aggregate", "합계, 집합체"], ["articulate", "명확히 표현하다"], ["converge", "한곳으로 모이다, 수렴하다"], ["delineate", "상세히 설명하다"], ["elucidate", "명확히 설명하다"], ["pervasive", "널리 퍼져 있는"]],
    partB: [["수정하다", "amend"], ["예상하다", "anticipate"], ["명백한, 분명한", "apparent"], ["편견, 편향", "bias"], ["비교할 만한", "comparable"], ["보완하다", "complement"], ["고갈시키다", "deplete"], ["방해하다, 지연시키다", "impede"], ["잠재된, 숨어 있는", "latent"], ["타당성을 확인하다", "validate"]],
    bank: ["clarify", "comprehensive", "conceive", "consensus", "deteriorate", "dimension", "displace", "encompass", "foster", "impartial", "invoke", "obsolete", "reconcile", "salient", "stringent"],
    blanks: [["The professor asked the student to __________ the main point of the essay.", "clarify"], ["The report provides a __________ analysis of the national education system.", "comprehensive"], ["The committee finally reached a __________ after several hours of discussion.", "consensus"], ["Road conditions may __________ rapidly during a severe winter storm.", "deteriorate"], ["The new highway could __________ hundreds of local residents.", "displace"], ["The course will __________ history, economics, and political science.", "encompass"], ["Good teachers __________ curiosity by encouraging students to ask questions.", "foster"], ["A judge must remain __________ when evaluating the evidence.", "impartial"], ["Many older devices became __________ after digital technology was introduced.", "obsolete"], ["Scientists tried to __________ the conflicting results of the two studies.", "reconcile"]],
  },
  "7-10": {
    partA: [["acquiesce", "마지못해 동의하다"], ["augment", "증가시키다"], ["coalesce", "합쳐지다"], ["conspicuous", "눈에 잘 띄는"], ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["humanism", "인문주의"], ["decipher", "해독하다"], ["virtually", "사실상, 거의"], ["tangible", "유형의, 명백한"]],
    partB: [["고갈시키다", "deplete"], ["반대하다; 의견 차이", "dissent"], ["이끌어 내다", "elicit"], ["오래 지속되는", "enduring"], ["촉매, 변화의 계기", "catalyst"], ["직관", "intuition"], ["민간 설화", "folklore"], ["일반화 가능성", "generalizability"], ["철거, 파괴", "demolition"], ["지속 가능성", "sustainability"]],
    bank: ["alternative", "assess", "celestial", "chronic", "compress", "discrepancy", "flourish", "frequency", "pesticide", "pivotal", "replicate", "residue", "suppression", "uphold", "wavelength"],
    blanks: [["Researchers attempted to __________ the original experiment under identical conditions.", "replicate"], ["Teachers use several methods to __________ students’ progress.", "assess"], ["The discovery played a __________ role in the development of modern medicine.", "pivotal"], ["There was a serious __________ between the two sets of financial records.", "discrepancy"], ["Computer systems can __________ digital files to reduce the storage space required.", "compress"], ["A radio receiver must be tuned to the correct __________.", "frequency"], ["The constitution requires courts to __________ the rights of all citizens.", "uphold"], ["Some agricultural chemicals leave a harmful __________ in the soil.", "residue"], ["The patient suffers from __________ pain that has continued for several years.", "chronic"], ["Small businesses began to __________ after the local economy recovered.", "flourish"]],
  },
} as const;


function printDay5(section: "list" | "test" | "test1" | "test2" | "answers") {
  printCurrentPage({ key: "printDay5", value: section });
}

function VocabularyTestPrintButtons() {
  return (
    <div className="test-print-buttons" aria-label="Print vocabulary tests separately">
      <button onClick={() => printDay5("test1")}>Print Test 1 (A–C)</button>
      <button onClick={() => printDay5("test2")}>Print Test 2 (D–F)</button>
    </div>
  );
}

function printSpeaking(section: "student" | "teacher") {
  printCurrentPage({ key: "printSpeaking", value: section });
}

function printEmailWriting(section: "student" | "teacher") {
  printCurrentPage({ key: "printEmailWriting", value: section });
}

function printDiscussionWriting(section: "student" | "samples" | "teacher") {
  printCurrentPage({ key: "printDiscussionWriting", value: section });
}

function ToeflDay1Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 1 vocabulary list">
        {toeflDay1Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay1Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const advancedDayTests = {
  2: {
    partA: ["ambiguous", "compelling", "discrepancy", "empirical", "feasible", "hypothesis", "inherent", "plausible", "scrutinize"],
    partAAnswers: ["모호한", "설득력 있는", "차이, 불일치", "경험적, 실증적인", "실행 가능한", "가설", "내재된, 타고난", "그럴듯한, 타당한", "면밀히 조사하다"],
    partB: ["임의적인, 제멋대로의", "일관성 있는", "악화시키다", "변동하다", "본질적인, 내재적인", "완화하다", "지속적인", "회복력 있는", "실행 가능한, 생존 가능한"],
    partBAnswers: ["arbitrary", "coherent", "exacerbate", "fluctuate", "intrinsic", "mitigate", "persistent", "resilient", "viable"],
    partC: ["to make something better or more effective", "based on reason or evidence; acceptable or correct", "coming after something else in time or order", "large or important enough to have an effect", "a model or pattern of thinking about something"],
    partCAnswers: ["enhance", "valid", "subsequent", "substantial", "paradigm"],
    bank: "conventional / marginal / preliminary / prominent / refine / radical / intrinsic / coherent / substantial / empirical",
    partD: ["The student revised the essay several times to __________ his argument.", "The professor gave a __________ explanation that was easy to follow.", "The study is still in the __________ stage, so more research is needed.", "The new law caused a __________ change in the education system.", "Reading books is a more __________ way of studying than using only short videos.", "The scientist became a __________ figure in the field of climate research."],
    partDAnswers: ["refine", "coherent", "preliminary", "radical", "conventional", "prominent"],
    sentenceWords: ["mitigate", "profound"],
    phraseKorean: ["empirical evidence", "mitigate the impact"],
    phraseKoreanAnswers: ["실증적 증거", "영향을 완화하다"],
    phraseEnglish: ["그럴듯한 설명", "자료를 면밀히 조사하다", "이후의 연구"],
    phraseEnglishAnswers: ["a plausible explanation", "scrutinize the data", "subsequent research"],
  },
  3: {
    partA: ["accumulate", "adjacent", "allocate", "analogous", "ascertain", "coincide", "collapse", "commence", "constrain"],
    partAAnswers: ["축적하다", "인접한", "할당하다", "유사한, 비슷한", "확인하다, 알아내다", "동시에 일어나다, 일치하다", "붕괴하다", "시작하다", "제한하다"],
    partB: ["보상하다", "모순되다", "전통적인, 관습적인", "감소하다", "얻다, 유래하다", "감지하다, 발견하다", "벗어나다", "마주치다, 접하다", "행사하다, 가하다"],
    partBAnswers: ["compensate", "contradict", "conventional", "decline", "derive", "detect", "deviate", "encounter", "exert"],
    partC: ["to change often, especially from one level or amount to another", "to suggest something without saying it directly", "to force someone to accept a rule, tax, or burden", "to include something as part of a larger whole", "to form an opinion based on evidence or reasoning"],
    partCAnswers: ["fluctuate", "imply", "impose", "incorporate", "infer"],
    bank: "accumulate / allocate / contradict / infer / modify / obtain / intervene / manipulate / negligible / indicate",
    partD: ["Scientists continued to __________ evidence over many years.", "The government must __________ resources carefully during a crisis.", "The new data seems to __________ the earlier theory.", "Students can __________ meaning from context when they do not know a word.", "The difference was so small that it was almost __________.", "The researchers had to __________ the procedure after discovering an error."],
    partDAnswers: ["accumulate", "allocate", "contradict", "infer", "negligible", "modify"],
    sentenceWords: ["coherent", "fluctuate"],
    phraseKorean: ["accumulate evidence", "allocate resources"],
    phraseKoreanAnswers: ["증거를 축적하다", "자원을 할당하다"],
    phraseEnglish: ["이론과 모순되다", "영향력을 행사하다", "의미를 추론하다"],
    phraseEnglishAnswers: ["contradict a theory", "exert influence", "infer meaning"],
  },
  4: {
    partA: ["abolish", "abstract", "abundant", "accommodate", "aggregate", "amend", "anticipate", "apparent", "bias"],
    partAAnswers: ["폐지하다", "추상적인", "풍부한", "수용하다, 맞추다", "합계, 집합체", "수정하다", "예상하다", "명백한, 분명한", "편견, 편향"],
    partB: ["명확히 하다", "비교할 만한", "보완하다", "포괄적인", "생각해 내다", "합의", "모순되다", "논란", "기준"],
    partBAnswers: ["clarify", "comparable", "complement", "comprehensive", "conceive", "consensus", "contradict", "controversy", "criterion"],
    partC: ["to take away an amount from a total", "to become worse in quality, condition, or value", "one part or aspect of a situation", "to take the place of something or move something from its usual position", "showing many different types or forms"],
    partCAnswers: ["deduct", "deteriorate", "dimension", "displace", "diverse"],
    bank: "eliminate / equivalent / exceed / exploit / fundamental / generate / hierarchy / apparent / controversy / comprehensive",
    partD: ["The school tried to __________ unnecessary rules from the system.", "The two courses are almost __________ in difficulty.", "The company’s profits may __________ expectations this year.", "Some companies __________ natural resources for economic gain.", "Respect for others is a __________ principle in many societies.", "The new policy may __________ considerable public debate."],
    partDAnswers: ["eliminate", "equivalent", "exceed", "exploit", "fundamental", "generate"],
    sentenceWords: ["clarify", "generate"],
    phraseKorean: ["abolish a system", "apparent reason"],
    phraseKoreanAnswers: ["제도를 폐지하다", "명백한 이유"],
    phraseEnglish: ["합의에 도달하다", "기대를 초과하다", "근본 원칙"],
    phraseEnglishAnswers: ["reach a consensus", "exceed expectations", "fundamental principle"],
  },
} as const;

function AdvancedDayMaterial({ day }: { day: 2 | 3 | 4 }) {
  const material = advancedDaySets[day];
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day}</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label={`TOEFL Day ${day} vocabulary list`}>
        {material.vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}
      </div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{material.phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function AdvancedDayTest({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material test-sheet" id={`day${day}-test`}>
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{test.partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the English spelling.</h3><div className="compact-answer-list">{test.partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the correct word for the English definition.</h3><div className="definition-test-list">{test.partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Fill in the blank with the proper word.</h3><p className="word-bank">{test.bank}</p><ol className="fill-list">{test.partD.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{test.sentenceWords.map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{test.phraseKorean.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{test.phraseEnglish.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function AdvancedDayAnswers({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material answer-key" id={`day${day}-answers`}>
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{test.partAAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{test.partBAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{test.partCAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Fill in the Blank</h3><ol>{test.partDAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol>{test.phraseKoreanAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol><h4>F-2</h4><ol>{test.phraseEnglishAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
    </section>
  );
}

function ToeflDay5Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 5 vocabulary list">
        {toeflDay5Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay5Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay6Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 6 vocabulary list">
        {toeflDay6Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay6Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const testLine = <span className="answer-line" aria-hidden="true" />;

function ToeflDay6Test() {
  const partA = ["abate", "anomalous", "articulate", "circumvent", "compatible", "contingent", "converge", "credible", "delineate"];
  const partB = ["감소시키다, 줄어들다", "별개의, 분리된", "왜곡하다", "명확히 설명하다", "포함하다, 아우르다", "촉진하다, 육성하다", "공정한, 편견 없는", "방해하다, 지연시키다", "언급하다, 적용하다"];
  const partC = [
    "present but hidden or not yet developed",
    "no longer used because something newer exists",
    "spreading widely throughout an area or group",
    "to find a way to make two different ideas or situations compatible",
    "unnecessary because it repeats something or is no longer useful",
  ];
  const partD = [
    <>Many scientists remain <b>__________</b> until the results are supported by additional evidence.</>,
    <>The region experienced only <b>__________</b> rainfall during the long dry season.</>,
    <>The laboratory follows <b>__________</b> safety regulations when handling chemicals.</>,
    <>The committee reached a <b>__________</b> conclusion that may change after further review.</>,
    <>Repeated misinformation can <b>__________</b> public trust in scientific institutions.</>,
    <>Independent researchers attempted to <b>__________</b> the findings by repeating the experiment.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day6-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">credible / impartial / reconcile / salient / skeptical / sporadic / stringent / tentative / undermine / validate</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["credible", "impartial"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["articulate an idea", "foster development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["진전을 방해하다", "널리 퍼진 영향", "결과의 타당성을 확인하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay6Answers() {
  return (
    <section className="full-material answer-key" id="day6-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["약해지다, 감소하다", "이례적인, 변칙적인", "명확히 표현하다", "우회하다, 피하다", "양립할 수 있는", "~에 달려 있는, 조건부의", "한곳으로 모이다, 수렴하다", "신뢰할 수 있는", "상세히 설명하다, 윤곽을 그리다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diminish", "discrete", "distort", "elucidate", "encompass", "foster", "impartial", "impede", "invoke"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["latent", "obsolete", "pervasive", "reconcile", "redundant"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["skeptical", "sporadic", "stringent", "tentative", "undermine", "validate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>생각을 명확히 표현하다</li><li>발전을 촉진하다</li></ol><h4>F-2</h4><ol><li>impede progress</li><li>a pervasive influence</li><li>validate the results</li></ol></div>
    </section>
  );
}

function ToeflDay7Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 7 vocabulary list">
        {toeflDay7Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay7Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay7Test() {
  const partA = ["acquiesce", "augment", "coalesce", "concede", "concurrent", "confer", "conspicuous", "constitute", "deplete"];
  const partB = ["퍼뜨리다, 확산시키다", "반대하다, 의견 차이", "이끌어 내다", "오래 지속되는", "수반하다, 필요로 하다", "애매한, 명확하지 않은", "만들어 내다, 공식화하다", "자극, 추진력", "억제하다, 방해하다"];
  const partC = [
    "existing naturally from birth rather than learned",
    "the quality of being honest and morally principled",
    "to intervene between people or groups to help resolve a disagreement",
    "to cause a situation, belief, or problem to continue",
    "directly related and important to the matter being considered",
  ];
  const partD = [
    <>Agriculture remains the <b>__________</b> source of employment in the region.</>,
    <>The two countries developed a <b>__________</b> trade relationship that benefits both sides.</>,
    <>Heavy rainfall helped <b>__________</b> the city&apos;s depleted water supply.</>,
    <>The assistant played a <b>__________</b> role while the director made the final decisions.</>,
    <>The medicine produced only a <b>__________</b> improvement that disappeared after a few hours.</>,
    <>Digital devices have become <b>__________</b> in modern classrooms and workplaces.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day7-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">integrity / mediate / pertinent / predominant / reciprocal / replenish / subordinate / transient / ubiquitous / unprecedented</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["unprecedented", "inhibit"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["augment capacity", "elicit a response"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["성장을 억제하다", "관련 있는 증거", "전례 없는 변화"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay7Answers() {
  return (
    <section className="full-material answer-key" id="day7-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["마지못해 동의하다, 묵인하다", "증가시키다, 증대하다", "합쳐지다, 하나가 되다", "인정하다, 양보하다", "동시에 일어나는", "상의하다, 부여하다", "눈에 잘 띄는", "구성하다, ~에 해당하다", "고갈시키다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diffuse", "dissent", "elicit", "enduring", "entail", "equivocal", "formulate", "impetus", "inhibit"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["innate", "integrity", "mediate", "perpetuate", "pertinent"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["predominant", "reciprocal", "replenish", "subordinate", "transient", "ubiquitous"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>능력을 증대하다</li><li>반응을 이끌어 내다</li></ol><h4>F-2</h4><ol><li>inhibit growth</li><li>pertinent evidence</li><li>unprecedented change</li></ol></div>
    </section>
  );
}

function ToeflDay8Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 8 vocabulary list">
        {toeflDay8Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay8Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay8Test() {
  const partA = ["communal", "exacerbate", "prolonged", "pollination", "epidemic", "infectious", "catalyst", "profound", "intuition"];
  const partB = ["방향을 바꾸다, 전환하다", "직선의, 선형적인", "수직의", "닳아 없어지다, 침식되다", "침식하다, 약화시키다", "보존, 보호", "가정하다, 이론으로 제시하다", "포기하다, 항복하다", "대안, 대체 가능한"];
  const partC = [
    "to choose not to have or do something",
    "a balance in which gaining one advantage requires accepting a disadvantage",
    "to give up something valuable for another purpose",
    "to understand or solve a problem",
    "a condition in which too many vehicles slow or block movement",
  ];
  const partD = [
    <>Lack of funding remains a major <b>__________</b> to completing the project.</>,
    <>The sun can <b>__________</b> heat across a vast distance.</>,
    <>Local health <b>__________</b> issued new safety guidelines.</>,
    <>The constitution protects individual <b>__________</b> and freedom of expression.</>,
    <>Cotton is widely used in the <b>__________</b> industry.</>,
    <>At high <b>__________</b>, the air becomes thinner and contains less oxygen.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day8-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">altitude / authority / humidity / liberty / obstacle / radiate / textile / trade-off / vertical / conservation</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["humidity", "divert"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["exacerbate a problem", "a profound effect"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["환경 보존", "실행 가능한 대안", "장애물을 극복하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay8Answers() {
  return (
    <section className="full-material answer-key" id="day8-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["공동의, 공동체의", "악화시키다", "장기간의, 오래 지속되는", "수분 (꽃가루받이)", "유행병, 급속한 확산", "전염성의", "촉매, 변화의 계기", "깊은, 심오한", "직관"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["divert", "linear", "vertical", "wear away", "erode", "conservation", "postulate", "surrender", "alternative"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["forgo", "trade-off", "sacrifice", "figure out", "traffic congestion"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["obstacle", "radiate", "authority", "liberty", "textile", "altitude"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문제를 악화시키다</li><li>깊은 영향</li></ol><h4>F-2</h4><ol><li>environmental conservation</li><li>a viable alternative</li><li>overcome an obstacle</li></ol></div>
    </section>
  );
}

function ToeflDay9Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 9 vocabulary list">{toeflDay9Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay9Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay9Test() {
  const partA = ["humanism", "decipher", "acquisition", "babble", "predisposition", "folklore", "ethnic", "heritage", "replicate", "bold"];
  const partB = ["집단의, 공동의", "개념, 생각", "규범, 일반적인 기준", "본질적으로", "조정, 일치, 정렬", "불일치, 차이", "중추적인, 매우 중요한", "평가하다", "유용성, 효용", "예산"];
  const partC = ["occurring at irregular intervals", "likely to change suddenly and unpredictably", "material left after a process is complete", "the act of getting rid of something", "small balls of ice that fall from clouds"];
  const partD = [
    <>A strong <b>__________</b> can carry water droplets high into a storm cloud.</>,
    <>Each tiny water <b>__________</b> freezes as it rises through the cold air.</>,
    <>Only a small <b>__________</b> of the ancient structure remains today.</>,
    <>Trust is a <b>__________</b> element of successful cooperation.</>,
    <>Scientists continue to debate the benefits and risks of <b>__________</b>.</>,
    <>The sudden <b>__________</b> damaged crops across the region.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day9-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">droplet / fundamental / genetic modification / hail / remnant / updraft / volatile / residue / disposal / intermittent</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["discrepancy", "pivotal"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["cultural heritage", "a pivotal role"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["결과를 재현하다", "유용성을 평가하다", "유전자 변형"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay9Answers() {
  return (
    <section className="full-material answer-key" id="day9-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay9Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay9Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["intermittent", "volatile", "residue", "disposal", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["updraft", "droplet", "remnant", "fundamental", "genetic modification", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문화유산</li><li>중추적인 역할</li></ol><h4>F-2</h4><ol><li>replicate the results</li><li>assess the utility</li><li>genetic modification</li></ol></div>
    </section>
  );
}

function ToeflDay10Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 10 vocabulary list">{toeflDay10Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay10Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay10Test() {
  const partA = ["virtually", "medium", "delineate", "tangible", "artifact", "frequency", "wavelength", "celestial", "compress", "complement"];
  const partB = ["일반화 가능성", "소비, 소모", "철거, 파괴", "인지의, 인지적인", "외계의; 외계 생명체", "인구 통계, 인구 특성", "현상", "억제, 진압", "자격을 주다, 권리를 부여하다", "촉진하다, 육성하다"];
  const partC = ["to use something wrongly or harmfully", "unfair treatment based on a personal characteristic", "to support or maintain a law, principle, or decision", "full of energy, activity, and life", "the ability to continue without exhausting resources"];
  const partD = [
    <>Farmers reduced their use of chemical <b>__________</b> to protect nearby insects.</>,
    <>Improved irrigation can increase crop <b>__________</b> during dry seasons.</>,
    <>The patient requires long-term treatment for a <b>__________</b> illness.</>,
    <>Local businesses began to <b>__________</b> after tourism returned.</>,
    <>Scientific decisions should be guided by evidence and <b>__________</b>.</>,
    <>The policy aims to prevent the <b>__________</b> of public authority.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day10-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">abuse / chronic / flourish / pesticide / rationality / suppression / yield / vibrant / uphold / consumption</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["phenomenon", "foster"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a tangible benefit", "cognitive development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["원칙을 지키다", "환경적 지속 가능성", "작물 생산량을 늘리다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay10Answers() {
  return (
    <section className="full-material answer-key" id="day10-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay10Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay10Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["abuse", "discrimination", "uphold", "vibrant", "sustainability"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["pesticide", "yield", "chronic", "flourish", "rationality", "abuse"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>명백한 이점</li><li>인지 발달</li></ol><h4>F-2</h4><ol><li>uphold a principle</li><li>environmental sustainability</li><li>increase crop yield</li></ol></div>
    </section>
  );
}

function ToeflDay11Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 11 vocabulary list">{toeflDay11Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic and practical combinations</h3><div className="phrase-list">{toeflDay11Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay11Test() {
  const partA = ["sophisticated", "nocturnal", "exceptional", "swiftly", "mechanism", "secrete", "bloodstream", "surge", "enrollment certification", "registrar"];
  const partB = ["가전제품, 기기", "소매점, 판매점", "편의 시설", "쾌적한, 기분 좋은", "약속, 헌신", "대안; 대체 가능한", "철저한, 면밀한", "창턱", "미지불 잔액", "설치"];
  const partC = ["officially chosen for a particular purpose", "the state of owning something", "the place to which someone or something is going", "available and ready to be used", "the main office of an organization"];
  const partD = [
    <>A company <b>__________</b> will explain the new service to customers.</>,
    <>The small hotel offers a warm and <b>__________</b> place to stay.</>,
    <>A safety <b>__________</b> must be completed before the building opens.</>,
    <>Members receive <b>__________</b> access to the private study room.</>,
    <>Please ask the <b>__________</b> for directions when you enter the office.</>,
    <>All visitors must leave personal <b>__________</b> in the storage area.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day11-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word or phrase.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word or phrase that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">cozy / exclusive / inspection / possession / receptionist / representative / designated / destination / headquarters / be on hand</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["commitment", "thorough"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a sophisticated mechanism", "enter the bloodstream"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["미지불 잔액", "지정된 구역", "점검을 실시하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay11Answers() {
  return (
    <section className="full-material answer-key" id="day11-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay11Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words and Phrases</h3><ol>{toeflDay11Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["designated", "possession", "destination", "be on hand", "headquarters"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["representative", "cozy", "inspection", "exclusive", "receptionist", "possessions"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1</h4><ol><li>정교한 작동 원리</li><li>혈류로 들어가다</li></ol><h4>F-2</h4><ol><li>an outstanding balance</li><li>a designated area</li><li>conduct an inspection</li></ol></div>
    </section>
  );
}

function ReviewTestMaterial({ range }: { range: keyof typeof reviewTests }) {
  const review = reviewTests[range];
  return (
    <>
      <section className="full-material test-sheet" id="selected-material">
        <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED REVIEW</span><h2>Review Test — Days {range}</h2></div><button onClick={() => printDay5("test")}>Print review test</button></div>
        <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
        <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{review.partA.map(([word], index) => <div key={word}><b>{index + 1}. {word}</b>{testLine}</div>)}</div></section>
        <section className="test-part"><span>PART B</span><h3>Write the correct English spelling.</h3><div className="compact-answer-list">{review.partB.map(([meaning], index) => <div key={meaning}><b>{index + 1}. {meaning}</b>{testLine}</div>)}</div></section>
        <section className="test-part review-blank-part"><span>PART C</span><h3>Complete the ten sentences using the word bank.</h3><p className="instructions">Fifteen words are given. Five words will not be used.</p><p className="word-bank">{review.bank.join(" / ")}</p><ol className="fill-list">{review.blanks.map(([sentence]) => <li key={sentence}>{sentence.replace("__________", "____________________")}</li>)}</ol></section>
      </section>
      <section className="full-material answer-key" id={`review-${range}-answers`}>
        <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED REVIEW</span><h2>Review Days {range} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
        <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{review.partA.map(([word, meaning]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{review.partB.map(([meaning, word]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART C</span><h3>Sentence Completion</h3><ol>{review.blanks.map(([, answer]) => <li key={answer}>{answer}</li>)}</ol></div>
      </section>
    </>
  );
}

function ToeflDay1Test() {
  const partA = ["abrupt", "adverse", "advocate", "amplify", "autonomous", "bolster", "causal", "corroborate", "crucial"];
  const partB = ["누적되는", "신중한, 의도적인", "해로운", "식별하다, 알아차리다", "널리 퍼뜨리다", "지배적인, 우세한", "명백한, 명시적인", "촉진하다, 용이하게 하다", "감당하기 어려운, 강력한"];
  const partC = [
    "certain to happen and impossible to avoid",
    "introducing new ideas or methods",
    "necessary and important as a complete part of something",
    "to show or prove that something is reasonable",
    "allowed by law or generally accepted as fair",
  ];
  const partD = [
    <>A good academic response should remain <b>__________</b> and avoid personal bias.</>,
    <>The disease is especially <b>__________</b> in densely populated regions.</>,
    <>The committee conducted a <b>__________</b> review of all available evidence.</>,
    <>Researchers must <b>__________</b> information from several studies before reaching a conclusion.</>,
    <>The author presents a <b>__________</b> argument that recognizes small but important differences.</>,
    <>Several <b>__________</b> students attended an information session before applying.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day1-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">explicit / mandatory / nuanced / objective / prevalent / prospective / rigorous / synthesize / inevitable / innovative</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["bolster", "detrimental"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adverse effects", "advocate a policy"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["증거를 확증하다", "학습을 촉진하다", "철저한 분석"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay1Answers() {
  return (
    <section className="full-material answer-key" id="day1-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["갑작스러운", "불리한, 해로운", "옹호하다, 지지자", "확대하다, 증폭시키다", "자율적인", "강화하다, 북돋우다", "인과 관계의", "입증하다, 확증하다", "결정적인, 매우 중요한"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["cumulative", "deliberate", "detrimental", "discern", "disseminate", "dominant", "explicit", "facilitate", "formidable"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["inevitable", "innovative", "integral", "justify", "legitimate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["objective", "prevalent", "rigorous", "synthesize", "nuanced", "prospective"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>부정적인 영향</li><li>정책을 옹호하다</li></ol><h4>F-2</h4><ol><li>corroborate the evidence</li><li>facilitate learning</li><li>rigorous analysis</li></ol></div>
    </section>
  );
}

function ToeflDay5Test() {
  const partA = ["adapt", "allocate", "analyze", "apparent", "assess", "capacity", "cease", "considerable", "conventional"];
  const partB = ["인접한", "바꾸다, 변경하다", "대략적인", "유익한", "상황", "보상하다", "구성 요소", "지속적인, 끊임없는", "기여하다"];
  const partC = [
    "to happen at the same time or to agree exactly",
    "to be made up of particular parts or elements",
    "to obtain something from a particular source",
    "to discover or notice something that is difficult to observe",
    "to recognize or show the difference between two things",
  ];
  const partD = [
    <>Researchers must <b>__________</b> the reliability of the data before drawing a conclusion.</>,
    <>The new program may <b>__________</b> students&apos; ability to think critically.</>,
    <>Scientists <b>__________</b> the decline in the population to habitat loss.</>,
    <>The two universities hope to <b>__________</b> a long-term research partnership.</>,
    <>Experts <b>__________</b> that the project will take approximately three years.</>,
    <>Without proper maintenance, the effectiveness of the system may gradually <b>__________</b>.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day5-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">adapt / attribute / contribute / diminish / emerge / enhance / establish / estimate / evaluate / distinguish</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["adapt", "contribute"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adapt to change", "allocate resources"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["영향을 평가하다", "발전에 기여하다", "관련성을 확립하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay5Answers() {
  return (
    <section className="full-material answer-key" id="day5-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["적응하다", "할당하다", "분석하다", "명백한, 분명한", "평가하다", "능력, 수용력", "중단되다, 멈추다", "상당한", "전통적인, 관습적인"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["adjacent", "alter", "approximate", "beneficial", "circumstance", "compensate", "component", "constant", "contribute"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["coincide", "consist", "derive", "detect", "distinguish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["evaluate", "enhance", "attribute", "establish", "estimate", "diminish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>변화에 적응하다</li><li>자원을 할당하다</li></ol><h4>F-2</h4><ol><li>assess the impact</li><li>contribute to development</li><li>establish a connection</li></ol></div>
    </section>
  );
}

const environmentSpeaking = [
  {
    question: "Have you ever changed one of your daily habits to help protect the environment? What did you do, and what happened?",
    process: "What I changed → Why it was hard or easy → What happened → How I felt",
    clues: [
      "using a reusable shopping bag or water bottle",
      "separating recycling more carefully",
      "using digital notes instead of printing",
      "turning off lights and electronics",
      "walking or using public transportation",
      "avoiding disposable items",
      "choosing eco-friendly products",
    ],
    details: [
      { label: "What you changed", examples: ["I stopped using plastic bags.", "I started bringing my own reusable bag.", "I began using digital notes instead of printing."] },
      { label: "When you changed it", examples: ["About a year ago, …", "A few months ago, I decided to …", "When I learned more about plastic waste, …"] },
      { label: "Why it was difficult or easy", examples: ["At first, I sometimes forgot to bring the bag with me.", "It was easy because I kept the bag near the front door.", "Changing my routine took a little time."] },
      { label: "What happened", examples: ["After a few weeks, it became a natural habit.", "I used fewer disposable items.", "My family started doing the same thing."] },
      { label: "A specific result", examples: ["I reduced plastic waste.", "I also saved a little money.", "I became more careful about what I bought."] },
      { label: "How you felt", examples: ["I felt that I was doing something positive.", "I was proud that a small change made a difference.", "I felt motivated to change another habit."] },
    ],
    endings: [
      "This small change made me feel that I was helping the environment.",
      "After a while, it became part of my daily routine.",
      "It showed me that even a small habit can make a difference.",
    ],
    sample: "I stopped using plastic bags and started bringing my own reusable bag. At first, I sometimes forgot to bring it, so it was a little inconvenient. However, after a few weeks, it became a habit. I also saved a little money because I didn’t have to pay for plastic bags. This small change made me feel that I was helping the environment in my daily life.",
    advanced: "Yes, I have. There are many environmental issues, such as excessive waste, pollution, and the destruction of animal habitats. About a year ago, I decided to stop using plastic bags and started carrying reusable shopping bags instead. At first, it was a little inconvenient, but after a while it became a habit. I also noticed that I was saving money because I no longer had to pay for plastic bags. In addition, I tried to reduce my use of everyday products that contain harmful chemicals because they can end up polluting the environment. It was a small change, but it made me feel that I was doing something positive for the environment.",
  },
  {
    question: "Tell me about a place in nature that left a strong impression on you.",
    process: "Place → When and with whom → What I did → What I noticed → What I learned or felt",
    clues: [
      "a mountain — hiking, sunrise, wildflowers, fresh air",
      "a forest — camping, collecting leaves, birds, plants",
      "a beach — sunset, swimming, shells, clear water",
      "a river or lake — picnic, canoeing, fish, quiet scenery",
      "a national park — trails, waterfalls, wildlife, photos",
      "a botanical garden — flowers, unusual plants, plant names",
      "the countryside — farms, fields, fruit picking, peaceful atmosphere",
    ],
    details: [
      { label: "What the place was", examples: ["One place I still remember is a national park.", "The place was a quiet beach near my hometown.", "I visited a mountain surrounded by untouched nature."] },
      { label: "When and with whom you went", examples: ["I visited it with my family a few years ago.", "I went there during a school trip.", "Last summer, I traveled there with two friends."] },
      { label: "What you did", examples: ["We spent the day hiking and taking pictures.", "We walked along the beach and watched the sunset.", "I collected leaves and learned about different plants."] },
      { label: "What you noticed", examples: ["The air was fresh and the area was very quiet.", "The water was clear, and I could see small fish.", "It was completely different from the busy city."] },
      { label: "A memorable detail", examples: ["I could see mountains, a river, and beautiful natural scenery.", "The sunset changed the sky to orange and pink.", "I heard birds and the sound of wind in the trees."] },
      { label: "What you learned or felt", examples: ["I realized how relaxing and valuable nature can be.", "I felt peaceful and refreshed.", "The experience made me want to protect natural places."] },
    ],
    endings: [
      "That experience made me appreciate nature more.",
      "It helped me realize how beautiful and powerful nature can be.",
      "It made me want to protect natural places.",
      "It is still one of the most memorable places I have ever visited.",
    ],
    sample: "One place I still remember is a national park that I visited with my family a few years ago. The air was fresh, and everything was so quiet compared to the city. We spent the whole day hiking and taking pictures of the mountains and the river. I realized how relaxing nature can be, and since then I’ve tried to spend more time outdoors whenever I have a chance.",
    advanced: "One place I still remember is Mt. Cook, which I visited during a biology camp when I was in secondary school. It was surrounded by lush greenery and untouched nature. During the camp, we collected different kinds of leaves, studied them, and classified them according to their species. Through that experience, I realized how vast, diverse, and resilient the natural world is, especially plant life. It made me appreciate nature much more than before.",
  },
];

function StudentUsefulEndings({ endings }: { endings: readonly string[] }) {
  return (
    <section className="useful-endings student-useful-endings">
      <h4>Useful Ending Sentences</h4>
      <ul>{endings.map((ending) => <li key={ending}>{ending}</li>)}</ul>
    </section>
  );
}

function EnvironmentSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "environment-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>Lesson 1 – Environment</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {environmentSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ADVANCED SAMPLE</span><p>{item.advanced}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const languageLearningSpeaking = [
  {
    question: "Tell me about a time when you successfully communicated in another language.",
    process: "Situation → Who I spoke with → What I did → Result → What I learned",
    clues: [
      "giving directions to a tourist",
      "ordering food at a restaurant abroad",
      "asking for help at an airport or station",
      "talking with an international student",
      "helping a foreign customer",
      "making a hotel reservation",
      "solving a misunderstanding",
      "having a short conversation with a neighbor or coworker",
    ],
    details: [
      { label: "When and where it happened", examples: ["A few months ago, …", "When I traveled to …", "One day at a train station, …"] },
      { label: "Who you spoke with", examples: ["I met a tourist who …", "I spoke with a hotel employee.", "A foreign customer asked me …"] },
      { label: "How you felt", examples: ["At first, I felt nervous.", "I was worried about making mistakes.", "I wasn’t confident about my pronunciation."] },
      { label: "What you did", examples: ["I stayed calm and used simple words.", "I spoke slowly and clearly.", "I used gestures when I didn’t know a word.", "I repeated or rephrased my explanation."] },
      { label: "The result", examples: ["The person understood me.", "We successfully solved the problem.", "The conversation went better than I expected."] },
    ],
    endings: [
      "This experience gave me more confidence in speaking English.",
      "It taught me that communication is more important than perfect grammar.",
      "After that experience, I became less afraid of making mistakes.",
      "I realized that even simple English can be useful in real-life situations.",
      "This experience motivated me to continue studying English.",
      "Although it was a short conversation, I felt proud of myself.",
    ],
    sample: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure whether I could explain the route clearly. However, I stayed calm and used simple words and gestures. I also spoke slowly and repeated the most important information. Fortunately, the tourist understood me and thanked me before leaving. Although it was only a short conversation, I felt proud of myself. This experience taught me that communication is more important than speaking perfect English, and it gave me more confidence to speak English in the future.",
    alternative: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure if I could explain clearly. However, I stayed calm and used simple English. The tourist understood me and thanked me before leaving. Even though it was a short conversation, it gave me much more confidence in my English-speaking ability.",
  },
  {
    question: "Describe a language-learning activity that you really enjoyed.",
    process: "Activity → When and where → What I did → Why I enjoyed it → What I learned",
    clues: [
      "watching movies or TV shows with English subtitles",
      "listening to English songs and studying the lyrics",
      "practicing conversation with a foreign friend",
      "playing an English vocabulary game",
      "participating in a group discussion",
      "reading an interesting English novel",
      "using a language-learning application",
      "acting out a short role-play with classmates",
    ],
    details: [
      { label: "What the activity was", examples: ["One activity I really enjoyed was …", "My favorite language-learning activity was …"] },
      { label: "When and where you did it", examples: ["I did this activity during an English class.", "I started doing it a few months ago.", "I usually did it at home after school."] },
      { label: "What you did", examples: ["I watched a short scene and repeated the dialogue.", "I learned new expressions from the lyrics.", "My classmates and I acted out different situations.", "I practiced speaking without reading a script."] },
      { label: "Why you enjoyed it", examples: ["It was entertaining and educational.", "It made learning feel less stressful.", "I could study expressions used in real conversations.", "It gave me many opportunities to practice speaking."] },
      { label: "What you learned", examples: ["I improved my pronunciation and listening skills.", "I became more comfortable speaking English.", "I learned useful everyday expressions.", "I remembered new words more easily."] },
    ],
    endings: [
      "This activity showed me that learning a language can be both useful and enjoyable.",
      "It helped me improve my English without feeling pressured.",
      "Because of this experience, I became more interested in learning English.",
      "It motivated me to practice English more regularly.",
      "I would definitely like to do this activity again.",
      "Overall, it was one of the most enjoyable and effective ways to study English.",
    ],
    sample: "One language-learning activity that I really enjoyed was watching English movies with subtitles. I started doing this at home a few months ago. While watching, I wrote down useful expressions and repeated some of the characters’ lines. I enjoyed this activity because it was entertaining and did not feel like traditional studying. It also helped me understand how native speakers use English in everyday conversations. As a result, I improved my listening skills and learned many natural expressions. Overall, this activity showed me that learning English can be both enjoyable and effective.",
    alternative: "One activity I really enjoy is watching TED Talks in English. I usually watch a short video and write down useful expressions that I hear. Then I try to use those expressions when I practice speaking. It doesn’t feel like studying because the topics are interesting, and I also learn about science, culture, and business at the same time.",
  },
];

function LanguageLearningSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "language-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 2 – Learning Languages</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {languageLearningSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ALTERNATIVE SAMPLE</span><p>{item.alternative}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const technologySpeaking = [
  {
    question: "Tell me about a piece of technology that has made your daily life easier. How has it helped you?",
    process: "Technology → How I use it → Life before it → How it helps → Result",
    clues: [
      "a smartphone — schedule, communication, studying",
      "a navigation app — directions and travel",
      "a language-learning app — vocabulary and pronunciation",
      "online banking — payments and money transfers",
      "a tablet or laptop — schoolwork and documents",
      "a smartwatch — exercise and health tracking",
      "a video-call app — staying in touch with family",
      "a delivery app — ordering food or groceries",
    ],
    details: [
      { label: "What the technology is", examples: ["The piece of technology I use the most is my smartphone.", "One useful tool in my daily life is a navigation app."] },
      { label: "When and why you started using it", examples: ["I started using it a few years ago.", "I began using it because I needed a better way to manage my schedule."] },
      { label: "How you use it", examples: ["I use it to communicate with my family and organize my schedule.", "I often use vocabulary apps while I’m commuting."] },
      { label: "What life was like before", examples: ["Before I used it, I found it difficult to study consistently.", "I used to waste time looking for directions."] },
      { label: "How it has helped", examples: ["Now I can study whenever I have a few free minutes.", "It helps me finish everyday tasks much more quickly."] },
    ],
    endings: [
      "It has made my life much more convenient.",
      "It saves me a lot of time every day.",
      "I use it almost every day.",
      "I can’t imagine my life without it now.",
      "It has become an essential part of my daily routine.",
    ],
    sample: "The piece of technology I use the most is my smartphone. I use it to manage my schedule, communicate with my family, and even study English. For example, I often use vocabulary apps while I’m commuting. Before I started using these apps, I found it difficult to study consistently. Now I can review English for just a few minutes whenever I have free time, which has really helped me improve.",
  },
  {
    question: "Describe a time when technology helped you solve a problem.",
    process: "Problem → Technology used → What happened → Result → Feeling",
    clues: [
      "navigation app — got lost and found the right route",
      "translation app — translated a menu or sign",
      "online banking — remembered and paid a bill quickly",
      "video call — contacted someone for immediate help",
      "search engine — found instructions to fix something",
      "AI tool — received ideas or grammar suggestions",
      "weather app — avoided rain or changed plans",
      "delivery app — ordered food or groceries when unable to go out",
      "school app — checked homework or class announcements",
      "digital map — found a nearby hospital, store, or station",
    ],
    details: [
      { label: "What the problem was", examples: ["Last year, I was visiting a city I had never been to before.", "I got lost after taking the wrong train."] },
      { label: "What technology you used", examples: ["Fortunately, I opened a navigation app on my phone.", "I used a translation app to understand the sign."] },
      { label: "What you did", examples: ["I entered my destination and followed the route.", "I searched for instructions and followed them step by step."] },
      { label: "The result", examples: ["The app showed me exactly how to reach my destination.", "I solved the problem without wasting much time."] },
      { label: "How you felt", examples: ["I felt relieved and grateful.", "The experience reminded me how useful technology can be."] },
    ],
    endings: [
      "It saved me a lot of time.",
      "Without it, I would have been really stressed.",
      "It helped me solve the problem quickly.",
      "That experience showed me how useful technology can be.",
      "Since then, I have relied on it more often.",
    ],
    sample: "Last year, I was traveling to a city that I had never visited before. I got lost because I took the wrong train. Fortunately, I used a navigation app on my phone, and it showed me exactly how to get to my destination. Without it, I probably would have wasted a lot of time. That experience reminded me how useful technology can be in everyday life.",
  },
];

function TechnologySpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "technology-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 3 – Technology</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {technologySpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const multiculturalismSpeaking = [
  {
    question: "Tell me about a time when you met someone from a different culture.",
    process: "When and where → Who I met → What we talked about → What surprised me → What I learned",
    clues: [
      "an international student at school",
      "a traveler at a café or tourist attraction",
      "a coworker or neighbor from another country",
      "a host family during a trip abroad",
      "a participant in an international event",
      "someone I met through a language exchange",
      "a foreign customer at work",
      "a teammate in a sports club or online community",
    ],
    details: [
      { label: "When and where it happened", examples: ["When I was traveling, …", "A few months ago at school, …", "One day at a café, …"] },
      { label: "Who you met", examples: ["I met a college student from Canada.", "I spoke with an international student.", "I met someone who had recently moved to Japan."] },
      { label: "How the conversation started", examples: ["We were both waiting for our drinks.", "I offered to help with directions.", "We started talking during a group activity."] },
      { label: "What you talked about", examples: ["We discussed food, school life, and family traditions.", "We compared our education systems.", "We talked about holidays in our countries."] },
      { label: "What surprised or interested you", examples: ["The conversation was more open than I expected.", "I learned that we had many interests in common.", "I was interested in the differences between our daily routines."] },
      { label: "What you learned", examples: ["People from different backgrounds can still have a lot in common.", "I became more open-minded.", "The experience made me more curious about other cultures."] },
    ],
    endings: [
      "The experience helped me understand another culture better.",
      "It showed me that people from different backgrounds often have many things in common.",
      "After that conversation, I became more interested in meeting people from other countries.",
      "It taught me to be more open-minded.",
    ],
    sample: "When I was traveling, I met a college student from Canada at a café. We started talking because we were both waiting for our drinks. We discussed our cultures, food, and education systems. I was surprised by how open and friendly the conversation was. It helped me realize that even though people come from different backgrounds, we often have many things in common.",
  },
  {
    question: "Describe an experience when you tried food from another culture.",
    process: "Food and place → Who I was with → First impression → Taste or preparation → What happened next",
    clues: [
      "Vietnamese rice noodles at a local restaurant",
      "Indian curry with unfamiliar spices",
      "Mexican tacos at a cultural festival",
      "Korean food prepared by a friend",
      "Japanese food during a trip",
      "a traditional dessert from another country",
      "food cooked by a host family",
      "a new dish recommended by a restaurant owner",
    ],
    details: [
      { label: "What food you tried", examples: ["I tried Vietnamese rice noodles for the first time.", "A friend introduced me to a traditional dish.", "I ordered a meal that I had never eaten before."] },
      { label: "When and where you tried it", examples: ["I tried it at a local restaurant.", "It happened during a cultural festival.", "I ate it while traveling with my family."] },
      { label: "Who you were with", examples: ["I was with a group of friends.", "My host family prepared it for me.", "A friend from another country recommended it."] },
      { label: "How you felt at first", examples: ["I wasn’t sure whether I would like it.", "The ingredients looked unfamiliar.", "I was excited but a little nervous."] },
      { label: "What it tasted like", examples: ["The broth was rich and flavorful.", "It was spicier than I expected.", "The texture and fresh ingredients made it delicious."] },
      { label: "What you learned or did later", examples: ["The owner explained how the dish was prepared.", "I learned more about the culture behind the food.", "Since then, I have enjoyed trying unfamiliar dishes."] },
    ],
    endings: [
      "The experience made me more willing to try unfamiliar food.",
      "I learned that food is an enjoyable way to understand another culture.",
      "Since then, I have tried foods from many different countries.",
      "It became one of my favorite dishes.",
    ],
    sample: "The first time I tried Vietnamese rice noodles was with my friends at a local restaurant. I had never eaten this kind of dish before, so I wasn’t sure if I would like it. Surprisingly, it was delicious. The broth was rich and flavorful, and the noodles were soft and fresh. The owner even explained how the dish was prepared, which made the experience even more interesting. Since then, I’ve enjoyed trying foods from different cultures whenever I have the opportunity.",
  },
];

function MulticulturalismSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "multiculturalism-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 4 – Multiculturalism</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {multiculturalismSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const preferenceSpeaking = [
  {
    topic: "Environment",
    question: "Some people prefer spending their free time in nature, while others prefer spending it in the city. Which do you prefer, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Nature — fresh air, quiet surroundings, hiking, beautiful scenery",
      "Nature — less stress, exercise, time away from screens",
      "City — restaurants, shopping, museums, entertainment",
      "City — convenient transportation, meeting friends, many choices",
    ],
    details: [
      { label: "State your preference", examples: ["I prefer spending my free time in nature.", "I would rather spend my free time in the city."] },
      { label: "Give your main reason", examples: ["Nature helps me relax after a busy week.", "The city gives me more activities to choose from."] },
      { label: "Add a personal example", examples: ["Last weekend, I went hiking with my family.", "For example, I often meet my friends downtown."] },
      { label: "Explain the result", examples: ["I returned home feeling calm and refreshed.", "We can eat, shop, and visit a museum in one afternoon."] },
    ],
    endings: [
      "That’s why spending time in nature is more enjoyable for me.",
      "For these reasons, I would rather spend my free time in the city.",
      "It helps me relax and return to my daily routine feeling refreshed.",
      "Overall, this choice fits my personality and lifestyle better.",
    ],
    intermediate: "I prefer spending my free time in nature because it helps me relax. For example, I sometimes go hiking with my family on weekends. The fresh air and quiet surroundings help me forget about school and other worries. Afterward, I usually feel healthier and more refreshed. That’s why spending time in nature is more enjoyable for me.",
    natural: "Personally, I’d choose nature over the city. City life can be busy and crowded, while natural places like mountains, forests, and even rural areas are peaceful and relaxing. I often go hiking in the mountains. As soon as I enter a forest and hear birds singing and streams flowing, I can leave the stress of city life behind. Spending time in nature helps me feel refreshed and gives me new energy. So, whenever I have free time, nature is definitely my first choice.",
  },
  {
    topic: "Technology",
    question: "Some people like trying the newest technology as soon as it becomes available, while others prefer waiting until it has been widely tested. Which are you more like, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Try it early — enjoy new features, save time, learn new tools quickly",
      "Try it early — useful for work or study, exciting to explore",
      "Wait — avoid technical problems, high prices, and disappointing products",
      "Wait — read reviews, compare choices, buy a more reliable version",
    ],
    details: [
      { label: "State your preference", examples: ["I like trying new technology right away.", "I prefer waiting until a product has been widely tested."] },
      { label: "Give your main reason", examples: ["New tools can make my work faster.", "Waiting helps me avoid technical problems and high prices."] },
      { label: "Add a personal example", examples: ["I bought a new device as soon as it was released.", "I once waited several months before buying a new phone."] },
      { label: "Explain the result", examples: ["I learned useful features before most people.", "I read reviews and chose a more reliable model."] },
    ],
    endings: [
      "That’s why I enjoy trying new technology as soon as possible.",
      "For these reasons, I prefer to wait until a product has been tested.",
      "This approach helps me make a smarter and more reliable choice.",
      "Overall, it is the most practical choice for me.",
    ],
    intermediate: "I prefer waiting until new technology has been widely tested. New products are often expensive and may have technical problems. For example, I once waited several months before buying a new phone. During that time, I read reviews and found a more reliable model at a lower price. This approach helps me make a smarter choice.",
    natural: "I’m definitely the kind of person who waits before buying new technology. Brand-new devices can be exciting, but they’re often overpriced and sometimes come with problems that nobody has discovered yet. I usually give a product a few months, read real customer reviews, and see whether the price drops. That strategy helped me choose a much more reliable phone last year. So for me, waiting is simply the smarter and less stressful option.",
  },
];

function PreferenceSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking preference-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Student Page · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Choose one side and answer in about 45 seconds. Plan your reason and example, then finish with one useful ending sentence.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card preference-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
            <StudentUsefulEndings endings={item.endings} />
            <div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} />
          </article>
        ))}
      </div>
    </section>
  );
}

function PreferenceSpeakingTeacherMaterial() {
  return (
    <section className="full-material speaking-material teacher-speaking" id="preference-teacher-source">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Teacher’s Source · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s source</button>
      </div>
      <p className="instructions">Each question follows the Lesson 1 teacher format with a response process, useful clues, useful details, ending sentences, an intermediate model, and a natural-flow model.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <div className="teacher-speaking-content">
              <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
              <div className="teacher-speaking-grid">
                <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
              </div>
              <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
              <section className="sample-response"><span>INTERMEDIATE SAMPLE</span><p>{item.intermediate}</p></section>
              <section className="sample-response advanced-response"><span>NATURAL FLOW</span><p>{item.natural}</p></section>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 1 (Template 1) — Dress Codes</h2>
          <p className="material-version">Student Page · Response Structure &amp; Example</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.<br /><em>OR</em><br />I believe <b>[main idea]</b>. The main reason is that <b>[reason]</b>.</p></li>
          <li><strong>Develop your idea</strong><p>To be specific, <b>[explanation]</b>.<br /><em>OR</em><br />When people <b>[situation or action]</b>, they can <b>[positive result]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[person or group]</b> may <b>[specific situation]</b>. In this case, <b>[explain what happens]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>EXAMPLE QUESTION</span>
          <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I believe</u> that dress codes are necessary <u className="template-word">because</u> they help create a respectful and professional environment. <u className="template-word">To be specific</u>, in certain places, inappropriate clothing can be seen as disrespectful. <u className="template-word">For example</u>, people usually wear black clothing at funerals to express respect and sadness, while colorful clothing may appear rude. <u className="template-word">Also</u>, if employees wear casual clothes in a shop, customers may not be able to tell who the employees are. Dress codes do not need to be overly strict, but reasonable guidelines can help everyone understand what is appropriate. <u className="template-word">That’s why I believe</u> dress codes are useful in schools and workplaces.</p>
        </div>
      </section>

      <section className="abstract-homework abstract-practice">
        <span>PRACTICE</span>
        <p>Many schools now offer cultural exchange programs where students can interact with people from different countries. Do you think these programs help students become more open-minded? Why or why not?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people argue that AI will create more opportunities for workers. They claim that it will lead to new types of jobs that do not exist now. Do you agree or disagree with this claim? Why?</p>
      </section>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingTeacherMaterial() {
  const dressCodeClues = [
    "Clear clothing rules create a respectful and professional environment.",
    "Dress codes can prevent distracting or inappropriate clothing.",
    "Uniform standards may reduce pressure to buy expensive or fashionable clothes.",
    "Customers may trust employees more when they look neat and professional.",
    "Reasonable guidelines help everyone understand what is appropriate.",
  ];
  const clothingFreedomClues = [
    "Clothing allows people to express their personality, culture, and identity.",
    "People can choose comfortable clothes that help them work or study effectively.",
    "Strict rules may be unfair to people with different cultural or religious needs.",
    "Most people can judge what is appropriate without detailed restrictions.",
    "Flexible guidelines allow individuality while still requiring respectful clothing.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="abstract-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 1 (Template 1) — Dress Codes</h2>
          <p className="material-version">Teacher’s Resource · Dress Codes</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Dress Codes</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{dressCodeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Clothing Freedom</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{clothingFreedomClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingLesson2Material() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 2 (Template 1) — Remote Teamwork</h2>
          <p className="material-version">Student Page · Response Structure &amp; Example</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.<br /><em>OR</em><br />I believe <b>[main idea]</b>. The main reason is that <b>[reason]</b>.</p></li>
          <li><strong>Develop your idea</strong><p>To be specific, <b>[explanation]</b>.<br /><em>OR</em><br />When people <b>[situation or action]</b>, they can <b>[positive result]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[person or group]</b> may <b>[specific situation]</b>. In this case, <b>[explain what happens]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>EXAMPLE QUESTION</span>
          <h3>Some people believe that teamwork is less effective when working remotely because there are fewer opportunities for communication. Do you agree or disagree? Why?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I disagree</u> with the idea that teamwork is less effective when people work remotely. <u className="template-word">The main reason is that</u> online tools make frequent communication possible. <u className="template-word">To be specific</u>, team members can use video calls, group chats, and shared documents to exchange ideas and check each other’s progress. <u className="template-word">For example</u>, a project team can hold a short video meeting each morning and update a shared file throughout the day. <u className="template-word">In this case</u>, everyone knows what has been completed and what still needs attention. Remote teamwork can sometimes cause misunderstandings, but clear schedules and regular check-ins can solve this problem. <u className="template-word">That’s why I believe</u> remote teams can be just as effective as teams working in the same office.</p>
        </div>
      </section>

      <section className="abstract-homework abstract-practice">
        <span>PRACTICE</span>
        <p>Some people prefer to donate money rather than time to organizations they support because they feel that financial support is more effective. Do you agree with this approach? Why or why not?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>In some countries, the number of people going to college is increasing. Do you think that where you live, college enrollment will increase in the future?</p>
      </section>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingLesson2TeacherMaterial() {
  const agreeingClues = [
    "Online messages may not show tone or facial expressions clearly.",
    "Team members may have fewer spontaneous conversations and idea-sharing moments.",
    "Different schedules or time zones can make meetings difficult to arrange.",
    "Technical problems can interrupt discussions and delay decisions.",
    "Some workers may feel isolated or less connected to the team.",
  ];
  const disagreeingClues = [
    "Video calls and group chats allow team members to communicate frequently.",
    "Shared documents make it easy to see progress and give immediate feedback.",
    "Remote workers can focus without frequent office interruptions.",
    "Clear schedules and regular check-ins help everyone stay organized.",
    "Teams can include skilled people from different cities or countries.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="abstract-lesson-2-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 2 (Template 1) — Remote Teamwork</h2>
          <p className="material-version">Teacher’s Resource · Remote Teamwork</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some people believe that teamwork is less effective when working remotely because there are fewer opportunities for communication. Do you agree or disagree? Why?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Agreeing</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{agreeingClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Disagreeing</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{disagreeingClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function Template1SpeakingLesson3Material() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 3 (Template 1) — Technology and Independence</h2>
          <p className="material-version">Student Page · Response Structure &amp; Example</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.<br /><em>OR</em><br />I agree or disagree that <b>[main idea]</b> because <b>[reason]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[person or group]</b> may <b>[specific situation]</b>.</p></li>
          <li><strong>Explain the result</strong><p>As a result, <b>[explain how the example supports your opinion]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>EXAMPLE QUESTION</span>
          <h3>Some people believe technology has made people less independent because they rely too much on digital devices. Do you agree or disagree?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I agree</u> that technology has made people less independent <u className="template-word">because</u> we often depend on digital devices to do simple tasks. <u className="template-word">For example</u>, many people use navigation apps whenever they go somewhere unfamiliar. My friend once lost his phone while traveling and had difficulty finding his hotel because he was used to following GPS instead of remembering directions. <u className="template-word">As a result</u>, relying too much on technology can make it harder for us to solve simple problems on our own. <u className="template-word">That’s why I believe</u> technology is useful, but we should not depend on it too much.</p>
        </div>
      </section>

      <section className="abstract-homework abstract-practice">
        <span>PRACTICE</span>
        <p>Some people think that neighborhoods with residents from many different cultures are interesting because of the variety of restaurants, shops, and activities. Do you agree that living in a multicultural area has advantages? Why or why not?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people believe schools should focus more on creativity than memorization. Do you agree or disagree?</p>
      </section>
    </section>
  );
}

function Template1SpeakingLesson3TeacherMaterial() {
  const agreeingClues = [
    "Navigation apps can weaken people’s ability to remember directions.",
    "People may rely on calculators or search engines for simple tasks.",
    "When a device is lost or stops working, users may struggle to solve problems on their own.",
    "Automatic reminders can make people less likely to remember schedules independently.",
    "Depending too heavily on technology may reduce practical problem-solving skills.",
  ];
  const disagreeingClues = [
    "Technology gives people quick access to information and useful skills.",
    "Digital tools help people complete tasks without depending on other people.",
    "Online learning allows students to study independently at their own pace.",
    "Navigation and translation apps help people travel confidently in unfamiliar places.",
    "Technology can support independence when people use it as a tool rather than rely on it completely.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-1-lesson-3-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 3 (Template 1) — Technology and Independence</h2>
          <p className="material-version">Teacher’s Resource · Technology &amp; Independence</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some people believe technology has made people less independent because they rely too much on digital devices. Do you agree or disagree?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Agreeing</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{agreeingClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Disagreeing</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{disagreeingClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function Template1SpeakingLesson4Material() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 4 (Template 1) — Eco-Friendly Products</h2>
          <p className="material-version">Student Page · Eco-Friendly Products</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[specific product, person, or situation]</b>.</p></li>
          <li><strong>Explain the result</strong><p>As a result, <b>[explain how the example supports your opinion]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>MAIN TOPIC</span>
          <h3>More companies are making eco-friendly products. Do you think that in the future most people will choose eco-friendly products over regular ones? Why or why not?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I believe</u> most people will choose eco-friendly products in the future <u className="template-word">because</u> these products are becoming more affordable and convenient. <u className="template-word">For example</u>, reusable shopping bags and energy-saving appliances were once less common or more expensive, but many companies now sell them at reasonable prices. <u className="template-word">As a result</u>, consumers can protect the environment without making major changes to their daily lives. Governments and companies are also encouraging greener choices by reducing plastic packaging and offering discounts. <u className="template-word">That’s why I believe</u> eco-friendly products will gradually become the normal choice for most people.</p>
        </div>
      </section>

      <section className="abstract-homework abstract-practice">
        <span>PRACTICE</span>
        <p>Some people argue that plastic is not necessarily harmful if it is used in moderation, while others believe its use should be greatly reduced because of environmental concerns. What do you think?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people are resistant to the idea of switching to electric vehicles. Do you think vehicles powered by fossil fuels will continue to be used in the future?</p>
      </section>
    </section>
  );
}

function Template1SpeakingLesson4TeacherMaterial() {
  const ecoFriendlyYesClues = [
    "People are becoming more concerned about pollution and climate change.",
    "Eco-friendly products are becoming cheaper as more companies produce them.",
    "The quality and variety of green products are improving.",
    "Governments may provide discounts, subsidies, or stricter environmental rules.",
    "Many consumers want their purchases to reflect their environmental values.",
  ];
  const ecoFriendlyNoClues = [
    "Eco-friendly products can still be more expensive than regular products.",
    "Many people choose convenience and familiar habits over environmental benefits.",
    "Green products may not be available in every area.",
    "Some consumers doubt environmental claims because of greenwashing.",
    "Price and performance may remain more important than sustainability for many buyers.",
  ];
  const moderatePlasticClues = [
    "Plastic is lightweight, inexpensive, and convenient.",
    "It is important for food safety and medical products.",
    "Plastic is durable and useful.",
    "Overuse is the real problem, not plastic itself.",
    "Recycling can reduce environmental damage.",
    "Completely replacing plastic may be unrealistic.",
  ];
  const reducePlasticClues = [
    "Plastic takes a long time to break down.",
    "It creates large amounts of waste and pollutes oceans and rivers.",
    "Plastic waste harms wildlife.",
    "Microplastics can enter water and food.",
    "Reusable alternatives are available.",
  ];
  const fossilFuelYesClues = [
    "Electric vehicles remain expensive for many people.",
    "Charging stations are not available everywhere, and charging takes time.",
    "Gasoline vehicles can be convenient for long trips.",
    "Some countries will transition slowly.",
    "Existing gasoline vehicles will remain on the road for many years.",
  ];
  const fossilFuelNoClues = [
    "Governments are promoting cleaner transportation.",
    "Electric-vehicle technology and batteries are improving.",
    "Charging infrastructure is expanding.",
    "Environmental concerns are increasing.",
    "Car manufacturers are investing heavily in electric vehicles.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-1-lesson-4-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 1</span>
          <h2>Lesson 4 (Template 1) — Eco-Friendly Products</h2>
          <p className="material-version">Teacher’s Resource · Eco-Friendly Products</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>MAIN TOPIC · ECO-FRIENDLY PRODUCTS</span>
        <h3>More companies are making eco-friendly products. Do you think that in the future most people will choose eco-friendly products over regular ones? Why or why not?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Yes — Most People Will Choose Them</h4><ul className="hyphen-clue-list">{ecoFriendlyYesClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>No — Regular Products Will Remain Common</h4><ul className="hyphen-clue-list">{ecoFriendlyNoClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>

      <section className="abstract-question-box">
        <span>PRACTICE · PLASTIC USE</span>
        <h3>Some people argue that plastic is not necessarily harmful if it is used in moderation, while others believe its use should be greatly reduced because of environmental concerns. What do you think?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Use Plastic in Moderation</h4><ul className="hyphen-clue-list">{moderatePlasticClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>Greatly Reduce Plastic Use</h4><ul className="hyphen-clue-list">{reducePlasticClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>

      <section className="abstract-question-box">
        <span>RECORDING HOMEWORK · FOSSIL-FUEL VEHICLES</span>
        <h3>Some people are resistant to the idea of switching to electric vehicles. Do you think vehicles powered by fossil fuels will continue to be used in the future?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Yes — They Will Continue</h4><ul className="hyphen-clue-list">{fossilFuelYesClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>No — They Will Gradually Disappear</h4><ul className="hyphen-clue-list">{fossilFuelNoClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingLesson3Material() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>ADVANCED LEVEL</span>
          <h2>Advanced Level – Lesson 1</h2>
          <p className="material-version">Student Page · Complete Template &amp; Model Answer</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use the complete template to organize your answer: reason → explanation → deeper meaning → broader benefit → conclusion.</p>

      <section className="abstract-complete-template lesson-three-template">
        <span>COMPLETE TEMPLATE</span>
        <p>
          Personally, I believe <strong>[main opinion]</strong> because <strong>[main reason]</strong>.<br />
          First of all, <strong>[first support point]</strong>. In other words, <strong>[explain it in a clearer or deeper way]</strong>.<br />
          Also, <strong>[second supporting point]</strong>, which can <strong>[give the benefit or result]</strong>.<br />
          Finally, by <strong>[third support point]</strong>, we can <strong>[give a broader benefit]</strong>.<br />
          That’s why I believe <strong>[repeat your main opinion]</strong>.
        </p>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>QUESTION</span>
          <h3>Some people believe that young people should be required to learn about traditional culture. Do you agree with this idea, or do you think they should focus more on contemporary culture? Why?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p>Personally, I believe students need to learn about traditional culture because it helps them understand their identity and community. First of all, traditional stories, customs, art, and festivals come from our ancestors and have shaped contemporary culture. In other words, understanding our cultural roots is an important part of knowing who we are. Also, traditions show how earlier generations lived and what values they considered important, which can sometimes give us valuable wisdom. Finally, by learning about past traditions that are different from the way we live today, we can become more open-minded and understand other cultures better. That’s why I believe students should learn about traditional culture.</p>
        </div>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people believe that young people should move out of their parents’ home as soon as they reach adulthood. Do you agree with that idea, or do you think it’s better for them to stay with their parents longer?</p>
      </section>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingLesson3TeacherMaterial() {
  const traditionalCultureClues = [
    "Traditional culture helps young people understand their history and identity.",
    "Learning customs and stories can strengthen connections between generations.",
    "Cultural knowledge helps preserve traditions that might otherwise disappear.",
    "Traditional arts and festivals can build pride in the local community.",
    "Understanding one’s own culture can make it easier to respect other cultures.",
  ];
  const contemporaryCultureClues = [
    "Contemporary culture is more closely connected to young people’s daily lives.",
    "Modern media, technology, and art prepare students for current society.",
    "Young people may feel more interested in topics that reflect their own experiences.",
    "Contemporary culture encourages creativity and new ways of thinking.",
    "Schools have limited time and should prioritize knowledge useful for the future.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="abstract-lesson-3-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>ADVANCED LEVEL</span>
          <h2>Advanced Level – Lesson 1</h2>
          <p className="material-version">Teacher’s Resource · Traditional and Contemporary Culture</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some people believe that young people should be required to learn about traditional culture. Do you agree with this idea, or do you think they should focus more on contemporary culture? Why?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Traditional Culture</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{traditionalCultureClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Contemporary Culture</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{contemporaryCultureClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function Template2SpeakingLesson1Material() {
  const referenceExpressions = [
    "According to what I learned in class, ...",
    "According to our school rules, ...",
    "According to an article I read, ...",
    "According to a survey I saw recently, ...",
    "According to a documentary I watched, ...",
    "Some experts say that ...",
    "Researchers have found that ...",
  ];

  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 7 (Template 2) — Musical-Instrument Education</h2>
          <p className="material-version">Student Page · Template, Reference Expressions &amp; Model Answer</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>

      <section className="abstract-complete-template template-two-reference">
        <span>COMPLETE TEMPLATE</span>
        <p>
          Personally, I believe <strong>[main opinion]</strong>.<br />
          First of all, <strong>[main reason]</strong>.<br />
          According to <strong>[source/reference]</strong>, <strong>[specific information that supports your reason]</strong>. This shows that <strong>[explain why the information is important]</strong>.<br />
          Also, <strong>[second supporting reason / benefit]</strong>, which can <strong>[result or effect]</strong>.<br />
          That’s why I believe <strong>[repeat your main opinion]</strong>.
        </p>
      </section>

      <section className="useful-endings template-two-expressions">
        <h4>Useful Reference Expressions</h4>
        <ul>{referenceExpressions.map((expression) => <li key={expression}>{expression}</li>)}</ul>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>QUESTION</span>
          <h3>Some people believe that learning to play a musical instrument should be mandatory in schools rather than an optional activity. Do you agree or disagree?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I believe</u> learning to play a musical instrument should be mandatory in schools. <u className="template-word">First of all</u>, playing an instrument can help students develop concentration and patience. <u className="template-word">According to an article I read</u>, learning music requires students to practice regularly and pay attention to small differences in rhythm and sound. <u className="template-word">This shows that</u> music education can develop skills that are useful in other subjects as well. <u className="template-word">Also</u>, playing music can give students a way to express themselves and reduce stress. <u className="template-word">That’s why I believe</u> learning a musical instrument should be part of every student&apos;s education.</p>
        </div>
      </section>

      <section className="abstract-homework">
        <span>PRACTICE QUESTION 1</span>
        <p>Some economists argue that technological advancement and automation are major factors contributing to youth unemployment, as machines and artificial intelligence replace many entry-level positions. Do you agree that technology is making it harder for young people to find jobs?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people believe that having at least one hobby is essential for a happy life. Do you think it is necessary to have a hobby?</p>
      </section>
    </section>
  );
}

function Template2SpeakingLesson1TeacherMaterial() {
  const mandatoryClues = [
    "Music practice can improve concentration, patience, and self-discipline.",
    "Students can express emotions and reduce stress through music.",
    "Group performances can develop cooperation and listening skills.",
    "School lessons give every student access to music education.",
  ];
  const optionalClues = [
    "Students have different interests and should choose activities they enjoy.",
    "Instruments and private practice can be expensive or difficult to provide.",
    "Mandatory lessons may create stress for students who are not interested in music.",
    "Schools could offer several arts options instead of requiring one activity.",
  ];
  const technologyHarderClues = [
    "Automation can replace routine entry-level tasks in factories, offices, and customer service.",
    "Young workers may not yet have the specialized skills needed for new technology-related jobs.",
    "Companies can use artificial intelligence instead of hiring assistants for basic research or writing tasks.",
    "According to employment reports, some traditional beginner positions are already disappearing.",
    "Rapid technological change can make newly learned skills outdated very quickly.",
  ];
  const technologyNotHarderClues = [
    "New technology creates jobs in software, data analysis, cybersecurity, and digital services.",
    "Online platforms make it easier for young people to find freelance and remote work.",
    "Digital tools can help beginners learn practical skills at a low cost.",
    "Young people often adapt to new technology faster than older workers.",
    "The main problem may be a mismatch between education and available jobs, not technology itself.",
  ];
  const hobbyNecessaryClues = [
    "Hobbies help people relax and recover from work or school stress.",
    "Regular leisure activities can provide a sense of progress and achievement.",
    "Group hobbies help people make friends and avoid loneliness.",
    "Creative or physical hobbies can support mental and physical health.",
    "Some experts say enjoyable activities can improve mood and life satisfaction.",
  ];
  const hobbyNotNecessaryClues = [
    "People can be happy through family relationships, friendships, or meaningful work.",
    "Busy people may not have enough time or money for a regular hobby.",
    "Resting, socializing, and spontaneous activities can provide the same benefits.",
    "Turning a hobby into an obligation may create pressure instead of happiness.",
    "Happiness depends on personal needs, so one lifestyle does not suit everyone.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-2-lesson-1-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 7 (Template 2) — Musical-Instrument Education</h2>
          <p className="material-version">Teacher’s Resource · Musical-Instrument Education</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students use a believable general reference, connect it directly to their main reason, and explain why the referenced information matters.</p>

      <section className="abstract-question-box">
        <span>MAIN TOPIC · MUSICAL-INSTRUMENT EDUCATION</span>
        <h3>Some people believe that learning to play a musical instrument should be mandatory in schools rather than an optional activity. Do you agree or disagree?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Mandatory Lessons</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{mandatoryClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Optional Lessons</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{optionalClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>

      <section className="abstract-question-box">
        <span>PRACTICE · TECHNOLOGY AND YOUTH UNEMPLOYMENT</span>
        <h3>Some economists argue that technological advancement and automation are major factors contributing to youth unemployment, as machines and artificial intelligence replace many entry-level positions. Do you agree that technology is making it harder for young people to find jobs?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Agree — Technology Makes It Harder</h4><ul className="hyphen-clue-list">{technologyHarderClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>Disagree — Technology Creates Opportunities</h4><ul className="hyphen-clue-list">{technologyNotHarderClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>

      <section className="abstract-question-box">
        <span>RECORDING HOMEWORK · HOBBIES AND HAPPINESS</span>
        <h3>Some people believe that having at least one hobby is essential for a happy life. Do you think it is necessary to have a hobby?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Yes — A Hobby Is Necessary</h4><ul className="hyphen-clue-list">{hobbyNecessaryClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>No — A Hobby Is Not Necessary</h4><ul className="hyphen-clue-list">{hobbyNotNecessaryClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>
    </section>
  );
}

function Template2SpeakingLesson2Material() {
  const referenceExpressions = [
    "According to what I learned in class, ...",
    "According to our school rules, ...",
    "According to an article I read, ...",
    "According to a survey I saw recently, ...",
    "According to a documentary I watched, ...",
    "Some experts say that ...",
    "Researchers have found that ...",
  ];

  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 8 (Template 2) — Language Learning and Healthy Sleep</h2>
          <p className="material-version">Student Page · Template, Reference Expressions &amp; Model Answer</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <section className="abstract-complete-template template-two-reference">
        <span>COMPLETE TEMPLATE</span>
        <p>
          Personally, I believe <strong>[main opinion]</strong>.<br />
          First of all, <strong>[main reason]</strong>.<br />
          According to <strong>[source/reference]</strong>, <strong>[specific information that supports your reason]</strong>. This shows that <strong>[explain why the information is important]</strong>.<br />
          Also, <strong>[second supporting reason / benefit]</strong>, which can <strong>[result or effect]</strong>.<br />
          That’s why I believe <strong>[repeat your main opinion]</strong>.
        </p>
      </section>

      <section className="useful-endings template-two-expressions">
        <h4>Useful Reference Expressions</h4>
        <ul>{referenceExpressions.map((expression) => <li key={expression}>{expression}</li>)}</ul>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>MAIN TOPIC</span>
          <h3>Some people believe children should begin learning a foreign language at an early age. Do you agree or disagree?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p><u className="template-word">Personally, I believe</u> children should begin learning a foreign language at an early age. <u className="template-word">First of all</u>, young children can become familiar with new sounds and pronunciation more naturally. <u className="template-word">According to an article I read</u>, children who are exposed to another language from an early age often find it easier to recognize and imitate unfamiliar sounds. <u className="template-word">This shows that</u> starting early can help children develop more natural pronunciation. <u className="template-word">Also</u>, learning another language can help children become more interested in other cultures. <u className="template-word">That’s why I believe</u> children can benefit from learning a foreign language at an early age.</p>
        </div>
      </section>

      <section className="abstract-homework abstract-practice">
        <span>PRACTICE QUESTION 1</span>
        <p>Some people believe getting enough sleep is the most important factor in maintaining good health. Do you agree, or do you think other factors are more important?</p>
      </section>

      <section className="abstract-homework">
        <span>RECORDING HOMEWORK</span>
        <p>Some people believe smartphones are one of the main causes of sleep problems among young people. Do you agree or disagree?</p>
      </section>
    </section>
  );
}

function Template2SpeakingLesson2TeacherMaterial() {
  const earlyLanguageAgreeClues = [
    "Young children can imitate unfamiliar sounds and pronunciation more naturally.",
    "Children often learn through games, songs, and repetition without feeling self-conscious.",
    "Starting early gives learners more years to build vocabulary and confidence.",
    "Learning another language can develop curiosity about other cultures.",
    "Some studies suggest that early language exposure supports flexible thinking.",
  ];
  const earlyLanguageDisagreeClues = [
    "Children should first build a strong foundation in their native language.",
    "Young learners may become confused or stressed if lessons are too demanding.",
    "Older students can learn grammar and study strategies more efficiently.",
    "Schools may not have enough qualified language teachers for very young children.",
    "Time may be better spent on play, social skills, and basic literacy.",
  ];
  const sleepMostImportantClues = [
    "Sleep allows the body and brain to recover from daily activity.",
    "Enough sleep improves concentration, memory, and mood.",
    "Healthy sleep supports the immune system and physical recovery.",
    "Well-rested people have more energy to exercise and make healthy choices.",
    "Poor sleep can affect both physical and mental health.",
  ];
  const otherHealthFactorsClues = [
    "A balanced diet provides the nutrients the body needs.",
    "Regular exercise strengthens the heart, muscles, and bones.",
    "Stress management and supportive relationships protect mental health.",
    "Avoiding smoking and excessive alcohol can prevent serious illness.",
    "Good health depends on several habits working together, not one factor alone.",
  ];
  const smartphoneAgreeClues = [
    "Bright screens before bedtime can make it harder for the brain to prepare for sleep.",
    "Messages, videos, games, and social media keep young people awake longer than planned.",
    "Notifications can interrupt sleep during the night.",
    "Fear of missing out encourages teenagers to check their phones repeatedly.",
    "Late-night phone use can become a habit that replaces a regular bedtime routine.",
  ];
  const smartphoneDisagreeClues = [
    "Schoolwork, exams, and academic pressure may be bigger causes of lost sleep.",
    "Stress, anxiety, and irregular schedules can cause sleep problems without phones.",
    "Caffeine and lack of exercise can also interfere with healthy sleep.",
    "Smartphones can support sleep through alarms, relaxation audio, and sleep-tracking apps.",
    "The real problem is how people use smartphones, not the devices themselves.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-2-lesson-2-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 8 (Template 2) — Language Learning and Healthy Sleep</h2>
          <p className="material-version">Teacher’s Resource · Language Learning &amp; Healthy Sleep</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose either position, connect one clue to a believable source, and explain how the referenced information supports their opinion.</p>

      <section className="abstract-question-box">
        <span>MAIN TOPIC · LEARNING A FOREIGN LANGUAGE</span>
        <h3>Some people believe children should begin learning a foreign language at an early age. Do you agree or disagree?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Agree — Begin at an Early Age</h4><ul className="hyphen-clue-list">{earlyLanguageAgreeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>Disagree — Begin Later</h4><ul className="hyphen-clue-list">{earlyLanguageDisagreeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>

      <section className="abstract-question-box">
        <span>PRACTICE · SLEEP AND HEALTH</span>
        <h3>Some people believe getting enough sleep is the most important factor in maintaining good health. Do you agree, or do you think other factors are more important?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Agree — Sleep Is Most Important</h4><ul className="hyphen-clue-list">{sleepMostImportantClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>Disagree — Other Factors Matter More</h4><ul className="hyphen-clue-list">{otherHealthFactorsClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>

      <section className="abstract-question-box">
        <span>RECORDING HOMEWORK · SMARTPHONES AND SLEEP</span>
        <h3>Some people believe smartphones are one of the main causes of sleep problems among young people. Do you agree or disagree?</h3>
      </section>
      <div className="teacher-speaking-grid abstract-clue-grid">
        <section><h4>Agree — Smartphones Are a Main Cause</h4><ul className="hyphen-clue-list">{smartphoneAgreeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
        <section><h4>Disagree — Other Causes Are More Important</h4><ul className="hyphen-clue-list">{smartphoneDisagreeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
      </div>
    </section>
  );
}

function Template2SpeakingLesson3Material() {
  const referenceExpressions = [
    "According to what I learned in class, ...",
    "According to our school rules, ...",
    "According to an article I read, ...",
    "According to a survey I saw recently, ...",
    "According to a documentary I watched, ...",
    "Some experts say that ...",
    "Researchers have found that ...",
  ];

  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 5 (Template 2) — Education and Conflict Resolution</h2>
          <p className="material-version">Student Page · Template, Reference Expressions &amp; Model Answer</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <section className="abstract-complete-template template-two-reference">
        <span>COMPLETE TEMPLATE</span>
        <p>
          Personally, I believe <strong>[main opinion]</strong>.<br />
          First of all, <strong>[main reason]</strong>.<br />
          According to <strong>[source/reference]</strong>, <strong>[specific information that supports your reason]</strong>. This shows that <strong>[explain why the information is important]</strong>.<br />
          Also, <strong>[second supporting reason / benefit]</strong>, which can <strong>[result or effect]</strong>.<br />
          That’s why I believe <strong>[repeat your main opinion]</strong>.
        </p>
      </section>

      <section className="useful-endings template-two-expressions">
        <h4>Useful Reference Expressions</h4>
        <ul>{referenceExpressions.map((expression) => <li key={expression}>{expression}</li>)}</ul>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC</span><h3>Some people believe that governments should provide more financial support for public schools. They argue that additional funding would help schools hire more teachers and improve learning facilities. Do you agree or disagree with this view? Explain your answer using specific reasons and examples.</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span><p><u className="template-word">Personally, I believe</u> public schools should receive more government support. <u className="template-word">First of all</u>, additional funding can give students more equal learning opportunities. <u className="template-word">According to an education report I read</u>, schools with smaller classes and enough learning materials are better able to support students who need extra help. <u className="template-word">This shows that</u> government funding can directly improve the quality of education, especially in lower-income communities. It can also help schools hire more teachers and replace outdated technology. <u className="template-word">That’s why I believe</u> governments should provide stronger financial support for public schools.</p></div>
      </section>

      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION 1</span><p>Some people believe that online education can help reduce educational inequality by giving students access to courses and teachers regardless of where they live. Others argue that students without reliable internet access or suitable devices may be left behind. Do you think online education is an effective way to reduce educational inequality? Why or why not?</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>When people have a serious disagreement, some believe it is helpful to seek advice from a trained professional, such as a counselor or mediator. Others think the people involved should resolve the problem on their own. Do you think professional help is an effective way to resolve conflicts? Explain your opinion using specific reasons and examples.</p></section>
    </section>
  );
}

function Template2SpeakingLesson3TeacherMaterial() {
  const topics = [
    { label: "MAIN TOPIC · PUBLIC-SCHOOL FUNDING", question: "Some people believe that governments should provide more financial support for public schools. They argue that additional funding would help schools hire more teachers and improve learning facilities. Do you agree or disagree with this view? Explain your answer using specific reasons and examples.", yes: ["reduce class sizes by hiring more teachers", "replace outdated facilities and technology", "offer extra support to students from lower-income families", "provide safer buildings and better learning materials", "create more equal educational opportunities"], no: ["require schools to use existing budgets more efficiently", "avoid raising taxes or reducing other public services", "give local communities more control over school spending", "encourage partnerships with businesses and nonprofit groups", "measure results before increasing funding"] },
    { label: "PRACTICE · ONLINE EDUCATION", question: "Some people believe that online education can help reduce educational inequality by giving students access to courses and teachers regardless of where they live. Others argue that students without reliable internet access or suitable devices may be left behind. Do you think online education is an effective way to reduce educational inequality? Why or why not?", yes: ["reach students in rural or underserved areas", "provide affordable access to expert teachers and courses", "allow students to review lessons at their own pace", "offer materials to students whose schools lack certain subjects", "reduce travel and location barriers"], no: ["recognize unequal access to devices and reliable internet", "provide face-to-face guidance for students who struggle", "support students who lack a quiet place to study", "avoid widening the gap in digital skills", "combine online resources with trained local teachers"] },
    { label: "RECORDING HOMEWORK · CONFLICT RESOLUTION", question: "When people have a serious disagreement, some believe it is helpful to seek advice from a trained professional, such as a counselor or mediator. Others think the people involved should resolve the problem on their own. Do you think professional help is an effective way to resolve conflicts? Explain your opinion using specific reasons and examples.", yes: ["provide a neutral point of view", "help both sides communicate calmly", "identify the real cause of a disagreement", "suggest structured and practical solutions", "prevent a conflict from becoming more serious"], no: ["the people involved may understand the situation better", "professional services can be expensive", "an outsider may make a private issue feel too formal", "both sides must genuinely want to cooperate", "some everyday conflicts can be solved through direct conversation"] },
  ];
  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-2-lesson-3-teacher-resource">
      <div className="material-title-row"><div><span>TEMPLATE 2 · USING A REFERENCE</span><h2>Lesson 5 (Template 2) — Education and Conflict Resolution</h2><p className="material-version">Teacher’s Resource · Education &amp; Conflict Resolution</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose either position, turn one clue into a believable reference, and explain clearly how it supports their opinion.</p>
      {topics.map((topic) => <div key={topic.question}><section className="abstract-question-box"><span>{topic.label}</span><h3>{topic.question}</h3></section><div className="teacher-speaking-grid abstract-clue-grid"><section><h4>Agree</h4><ul className="hyphen-clue-list">{topic.yes.map((clue) => <li key={clue}>{clue}</li>)}</ul></section><section><h4>Disagree / Limitation</h4><ul className="hyphen-clue-list">{topic.no.map((clue) => <li key={clue}>{clue}</li>)}</ul></section></div></div>)}
    </section>
  );
}

function Template2SpeakingLesson4Material() {
  const referenceExpressions = [
    "According to what I learned in class, ...",
    "According to our school rules, ...",
    "According to an article I read, ...",
    "According to a survey I saw recently, ...",
    "According to a documentary I watched, ...",
    "Some experts say that ...",
    "Researchers have found that ...",
  ];

  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TEMPLATE 2 · USING A REFERENCE</span>
          <h2>Lesson 6 (Template 2) — Payments, Careers and Decisions</h2>
          <p className="material-version">Student Page · Template, Reference Expressions &amp; Model Answer</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <section className="abstract-complete-template template-two-reference">
        <span>COMPLETE TEMPLATE</span>
        <p>
          Personally, I believe <strong>[main opinion]</strong>.<br />
          First of all, <strong>[main reason]</strong>.<br />
          According to <strong>[source/reference]</strong>, <strong>[specific information that supports your reason]</strong>. This shows that <strong>[explain why the information is important]</strong>.<br />
          Also, <strong>[second supporting reason / benefit]</strong>, which can <strong>[result or effect]</strong>.<br />
          That’s why I believe <strong>[repeat your main opinion]</strong>.
        </p>
      </section>

      <section className="useful-endings template-two-expressions">
        <h4>Useful Reference Expressions</h4>
        <ul>{referenceExpressions.map((expression) => <li key={expression}>{expression}</li>)}</ul>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC</span><h3>Some people believe that digital payments like mobile apps and credit cards are safer than carrying cash because they can be tracked and protected. Do you agree that digital payments are more secure than cash? Why or why not?</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span><p><u className="template-word">Personally, I believe</u> digital payments can be more secure than carrying cash. <u className="template-word">First of all</u>, they offer ways to protect and track our money. <u className="template-word">According to an article</u>, customers can lock a misplaced debit card through the bank’s mobile app. <u className="template-word">This shows that</u> users may have more control when something goes wrong. For example, they can check their payment history and report an unfamiliar transaction. <u className="template-word">Also</u>, a lost card can be blocked, <u className="template-word">which can</u> prevent further use. Lost cash is usually harder to recover. <u className="template-word">That’s why I believe</u> digital payments can be a safer choice.</p></div>
      </section>

      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION 1</span><p>Many job seekers today believe that working for large corporations provides better career advancement opportunities compared to working at smaller companies. They argue that big companies often have more resources, training programs, and promotion possibilities. Do you agree or disagree with this view? Why?</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>In today’s fast-paced world, many business leaders argue that quick decision-making is essential for success. They believe that making decisions quickly leads to better outcomes than taking too much time to deliberate. Do you agree or disagree with this idea? Why?</p></section>
    </section>
  );
}

function Template2SpeakingLesson4TeacherMaterial() {
  const topics = [
  {
    "label": "MAIN TOPIC · DIGITAL PAYMENTS",
    "question": "Some people believe that digital payments like mobile apps and credit cards are safer than carrying cash because they can be tracked and protected. Do you agree that digital payments are more secure than cash? Why or why not?",
    "yes": [
      "check transaction records to identify unfamiliar payments",
      "block a lost card or suspend a payment account",
      "protect access with passwords or biometric authentication",
      "avoid carrying large amounts of cash",
      "receive alerts about account activity"
    ],
    "no": [
      "cash cannot be stolen through an online account",
      "phishing can trick users into revealing account details",
      "weak passwords can leave accounts exposed",
      "cash works without a phone, electricity, or an internet connection",
      "digital protection depends on the service and the user’s habits"
    ]
  },
  {
    "label": "PRACTICE · LARGE CORPORATIONS",
    "question": "Many job seekers today believe that working for large corporations provides better career advancement opportunities compared to working at smaller companies. They argue that big companies often have more resources, training programs, and promotion possibilities. Do you agree or disagree with this view? Why?",
    "yes": [
      "access structured training and mentoring programmes",
      "apply for different roles within the same company",
      "learn from experienced specialists",
      "work on larger projects with more resources",
      "follow clearly defined career paths"
    ],
    "no": [
      "smaller companies may offer wider responsibilities earlier",
      "employees can work more closely with senior managers",
      "good performance may be more visible in a small team",
      "large companies may have intense competition for promotions",
      "career progress depends on the role and company culture, not size alone"
    ]
  },
  {
    "label": "RECORDING HOMEWORK · QUICK DECISION-MAKING",
    "question": "In today’s fast-paced world, many business leaders argue that quick decision-making is essential for success. They believe that making decisions quickly leads to better outcomes than taking too much time to deliberate. Do you agree or disagree with this idea? Why?",
    "yes": [
      "respond quickly to changing customer needs",
      "take opportunities before competitors do",
      "avoid delays on routine or reversible decisions",
      "keep projects moving and teams focused",
      "adjust an initial decision after receiving feedback"
    ],
    "no": [
      "complex decisions require time to compare alternatives",
      "rushing can cause costly mistakes",
      "important information may be overlooked",
      "consulting colleagues can reveal unexpected problems",
      "irreversible decisions deserve careful consideration"
    ]
  }
];
  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-2-lesson-4-teacher-resource">
      <div className="material-title-row"><div><span>TEMPLATE 2 · USING A REFERENCE</span><h2>Lesson 6 (Template 2) — Payments, Careers and Decisions</h2><p className="material-version">Teacher’s Resource · Payments, Careers &amp; Decisions</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose either position, use a reference they can accurately describe, and explain how it supports their opinion. The model uses Chase Bank’s guidance on locking a misplaced debit card as its reference.</p>
      {topics.map((topic) => <div key={topic.question}><section className="abstract-question-box"><span>{topic.label}</span><h3>{topic.question}</h3></section><div className="teacher-speaking-grid abstract-clue-grid"><section><h4>Agree</h4><ul className="hyphen-clue-list">{topic.yes.map((clue) => <li key={clue}>{clue}</li>)}</ul></section><section><h4>Disagree / Limitation</h4><ul className="hyphen-clue-list">{topic.no.map((clue) => <li key={clue}>{clue}</li>)}</ul></section></div></div>)}
    </section>
  );
}


function Template3SpeakingLesson1Material() {
  return <>
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 10 (Template 3) — Daily Routine</h2><p className="material-version">Student Page · Daily Routine</p></div><button onClick={() => printSpeaking("student")}>Print student page</button></div>
      <section className="abstract-complete-template"><span>COMPLETE TEMPLATE</span><p>
        I agree / disagree that <strong>[main opinion]</strong>.<br />
        To begin with, <strong>[first reason]</strong>. In fact, <strong>[supporting detail or personal experience]</strong>.<br />
        On top of that, <strong>[second reason]</strong>. To be specific, <strong>[explain how or why]</strong>.<br />
        All things considered, I believe that <strong>[restate your opinion]</strong>.
      </p></section>
      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC</span><h3>Some people believe maintaining the same routine each day offers mental health benefits. Do you agree that following a daily routine is beneficial in this regard? Why or why not?</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span><p><u className="template-word">I agree that</u> following a daily routine has a positive impact on mental health. <u className="template-word">To begin with,</u> it gives me a sense of confidence. <u className="template-word">In fact,</u> I feel good about myself whenever I successfully complete the tasks on my schedule. <u className="template-word">On top of that,</u> following a routine helps reduce my stress. <u className="template-word">To be specific,</u> I don&apos;t have to worry about what I should be doing throughout the day because I already have a clear plan. <u className="template-word">All things considered, I believe that</u> maintaining a daily routine is beneficial for my mental well-being.</p></div>
      </section>
      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION · SLEEP SCHEDULE</span><p>Sleep schedules can vary greatly from person to person. If you had to choose, would you prefer to go to bed early and wake up early, or go to bed late and wake up late? Why?</p><p>Opening: I would prefer to <strong>[your preference]</strong>.</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>Some people argue that traditional stress relief methods like meditation and deep breathing exercises are more effective than modern digital approaches such as using relaxation apps or watching videos online. Do you agree or disagree with this view?</p></section>
    </section>
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-3-lesson-1-teacher-resource">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 10 (Template 3) — Daily Routine</h2><p className="material-version">Teacher’s Resource · Daily Routine</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose a position and develop two different reasons. Follow “To begin with” with “In fact,” and “On top of that” with “To be specific.” Encourage concrete details from their own lives.</p>
      {[
        {topic: "MAIN TOPIC · DAILY ROUTINE", question: "Some people believe maintaining the same routine each day offers mental health benefits. Do you agree that following a daily routine is beneficial in this regard? Why or why not?", a: "Agree", b: "Disagree / Prefer flexibility", left: ["feel proud after completing planned tasks", "spend less time deciding what to do next", "make time for rest and enjoyable activities", "describe a personal study or morning routine"], right: ["feel pressured by a strict schedule", "need flexibility when unexpected events occur", "enjoy variety instead of repeating the same activities", "adjust plans to energy levels and changing priorities"]},
        {topic: "PRACTICE · SLEEP SCHEDULE", question: "Sleep schedules can vary greatly from person to person. If you had to choose, would you prefer to go to bed early and wake up early, or go to bed late and wake up late? Why?", a: "Early to bed, early to rise", b: "Late to bed, late to rise", left: ["have quiet time before school or work", "avoid rushing in the morning", "finish important tasks earlier", "describe a morning activity you enjoy"], right: ["prefer the quiet of late evenings", "fit a later work or study schedule", "have more time for evening activities", "explain how you would still allow enough sleep"]},
        {topic: "HOMEWORK · STRESS RELIEF", question: "Some people argue that traditional stress relief methods like meditation and deep breathing exercises are more effective than modern digital approaches such as using relaxation apps or watching videos online. Do you agree or disagree with this view?", a: "Traditional methods", b: "Digital approaches", left: ["take a break from screens and notifications", "practise without a device or internet connection", "use a simple breathing routine before a difficult task", "describe when a quiet break helped you feel calmer"], right: ["follow guided instructions in an app", "choose relaxing music or videos you enjoy", "use reminders to take regular breaks", "describe a helpful digital tool without inventing research"]}
      ].map(t => <div key={t.topic}><section className="abstract-question-box"><span>{t.topic}</span><h3>{t.question}</h3></section><div className="teacher-speaking-grid abstract-clue-grid"><section><h4>{t.a}</h4><ul className="hyphen-clue-list">{t.left.map(c => <li key={c}>{c}</li>)}</ul></section><section><h4>{t.b}</h4><ul className="hyphen-clue-list">{t.right.map(c => <li key={c}>{c}</li>)}</ul></section></div></div>)}
    </section>
  </>;
}

function Template3SpeakingLesson2Material() {
  return <>
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 11 (Template 3) — Cleaning Services</h2><p className="material-version">Student Page · Cleaning Services, Outdoor Activities &amp; Advertising</p></div><button onClick={() => printSpeaking("student")}>Print student page</button></div>
      <section className="abstract-complete-template"><span>COMPLETE TEMPLATE</span><p>
        I agree / disagree that <strong>[main opinion]</strong>.<br />
        To begin with, <strong>[first reason]</strong>. In fact, <strong>[supporting detail or personal experience]</strong>.<br />
        On top of that, <strong>[second reason]</strong>. To be specific, <strong>[explain how or why]</strong>.<br />
        All things considered, I believe that <strong>[restate your opinion]</strong>.
      </p></section>
      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC</span><h3>Professional cleaning services are becoming popular these days. Many people feel that paying to have someone clean their home is worthwhile because it results in more free time. Do you think this is a good idea? Why or why not?</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span><p><u className="template-word">I agree that</u> paying for professional cleaning services can be worthwhile. <u className="template-word">To begin with,</u> it gives busy people more free time. <u className="template-word">In fact,</u> someone who spends Saturday cleaning could use those hours to relax or spend time with family instead. <u className="template-word">On top of that,</u> it can make household responsibilities easier to manage. <u className="template-word">To be specific,</u> a cleaner can take care of demanding tasks, such as scrubbing the bathroom, while the homeowner handles smaller daily chores. <u className="template-word">All things considered, I believe that</u> hiring a cleaner is a good idea for people who can afford it.</p></div>
      </section>
      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION · OUTDOOR ACTIVITIES</span><p>Some experts argue that spending time outdoors significantly improves both physical fitness and mental well-being compared to indoor alternatives. Do you agree that outdoor activities provide greater health benefits than indoor activities? Why or why not?</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>Online retailers often send personalized advertisements and product recommendations based on customers’ previous purchases and browsing history. Some people believe that these personalized marketing strategies are helpful because they save time by showing relevant products. Do you agree or disagree with this viewpoint? Why?</p></section>
    </section>
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-3-lesson-2-teacher-resource">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 11 (Template 3) — Cleaning Services</h2><p className="material-version">Teacher’s Resource · Cleaning Services, Outdoor Activities &amp; Advertising</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose a position and develop two different reasons. Follow “To begin with” with “In fact,” and “On top of that” with “To be specific.” Encourage concrete details from their own lives.</p>
      {[
        {"topic": "MAIN TOPIC · CLEANING SERVICES", "question": "Professional cleaning services are becoming popular these days. Many people feel that paying to have someone clean their home is worthwhile because it results in more free time. Do you think this is a good idea? Why or why not?", "a": "Worthwhile", "b": "Not worthwhile", "left": ["free up time for family or rest", "delegate demanding household chores", "reduce arguments about who does the cleaning", "choose occasional help within a budget"], "right": ["save money by cleaning yourself", "prefer privacy at home", "share chores among family members", "explain why the cost outweighs the time saved"]},
        {"topic": "PRACTICE · OUTDOOR ACTIVITIES", "question": "Some experts argue that spending time outdoors significantly improves both physical fitness and mental well-being compared to indoor alternatives. Do you agree that outdoor activities provide greater health benefits than indoor activities? Why or why not?", "a": "Prefer outdoor activities", "b": "Prefer indoor activities / Depends", "left": ["enjoy a change of scenery", "feel motivated to walk or play outside", "combine exercise with time in nature", "describe how an outdoor activity makes you feel"], "right": ["exercise regardless of rain or heat", "choose a controlled and comfortable environment", "use indoor equipment for a specific goal", "argue that consistency matters more than location"]},
        {"topic": "HOMEWORK · PERSONALISED ADVERTISING", "question": "Online retailers often send personalized advertisements and product recommendations based on customers’ previous purchases and browsing history. Some people believe that these personalized marketing strategies are helpful because they save time by showing relevant products. Do you agree or disagree with this viewpoint? Why?", "a": "Helpful", "b": "Unhelpful / Concerns", "left": ["find relevant products more quickly", "discover items related to a hobby", "compare suitable options with less searching", "describe a useful recommendation"], "right": ["feel uncomfortable about browsing being tracked", "buy unnecessary items on impulse", "receive repetitive or inaccurate suggestions", "miss alternatives outside previous interests"]}
      ].map(t => <div key={t.topic}><section className="abstract-question-box"><span>{t.topic}</span><h3>{t.question}</h3></section><div className="teacher-speaking-grid abstract-clue-grid"><section><h4>{t.a}</h4><ul className="hyphen-clue-list">{t.left.map(c => <li key={c}>{c}</li>)}</ul></section><section><h4>{t.b}</h4><ul className="hyphen-clue-list">{t.right.map(c => <li key={c}>{c}</li>)}</ul></section></div></div>)}
    </section>
  </>;
}

function Template3SpeakingLesson3Material() {
  return <>
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 12 (Template 3) — E-books</h2><p className="material-version">Student Page · E-books, Premium Brands &amp; Advertising</p></div><button onClick={() => printSpeaking("student")}>Print student page</button></div>
      <section className="abstract-complete-template"><span>COMPLETE TEMPLATE</span><p>
        I agree / disagree that <strong>[main opinion]</strong>.<br />
        To begin with, <strong>[first reason]</strong>. In fact, <strong>[supporting detail or personal experience]</strong>.<br />
        On top of that, <strong>[second reason]</strong>. To be specific, <strong>[explain how or why]</strong>.<br />
        All things considered, I believe that <strong>[restate your opinion]</strong>.
      </p></section>
      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC</span><h3>Some people believe that e-books are better for the environment. They would argue, for example, that e-books save paper and other resources. Do you agree that e-books are better for the environment? Why or why not?</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span><p><u className="template-word">I agree that</u> e-books can be better for the environment, especially for frequent readers. <u className="template-word">To begin with,</u> they can reduce paper use. <u className="template-word">In fact,</u> someone who reads several books each month can download them onto one device instead of buying new printed copies. <u className="template-word">On top of that,</u> e-books do not need individual packaging or delivery. <u className="template-word">To be specific,</u> downloading a book avoids the boxes and transport involved in shipping a new copy. Producing electronic devices also affects the environment, so keeping the same device for years matters. <u className="template-word">All things considered, I believe that</u> e-books are a good environmental choice when readers use an existing device for a long time.</p></div>
      </section>
      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION · PREMIUM BRANDS</span><p>Some people believe that premium brands are worth the extra cost because they offer better quality and service. Do you agree with this idea? Explain why you think so.</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>Some people think advertising helps consumers find good products, while others believe ads try to make people buy things they don’t really need. Do you think advertising generally helps or harms consumers? Why?</p></section>
    </section>
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="template-3-lesson-3-teacher-resource">
      <div className="material-title-row"><div><span>TEMPLATE 3 · TWO REASONS WITH DETAILS</span><h2>Lesson 12 (Template 3) — E-books</h2><p className="material-version">Teacher’s Resource · E-books, Premium Brands &amp; Advertising</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose a position and develop two different reasons. Follow “To begin with” with “In fact,” and “On top of that” with “To be specific.” Encourage concrete details from their own lives.</p>
      {[
        {"topic": "MAIN TOPIC · E-BOOKS", "question": "Some people believe that e-books are better for the environment. They would argue, for example, that e-books save paper and other resources. Do you agree that e-books are better for the environment? Why or why not?", "a": "Agree", "b": "Disagree / Depends", "left": ["reduce demand for paper when replacing new printed books", "use one existing device to read many books", "avoid packaging and delivery for each new book", "explain that the benefit depends on reading habits"], "right": ["manufacturing devices uses materials and energy", "frequent device replacement creates electronic waste", "borrow printed books or share them with others", "consider how many books someone actually reads"]},
        {"topic": "PRACTICE · PREMIUM BRANDS", "question": "Some people believe that premium brands are worth the extra cost because they offer better quality and service. Do you agree with this idea? Explain why you think so.", "a": "Worth the extra cost", "b": "Not worth the extra cost", "left": ["durable products may need fewer replacements", "reliable repairs or warranties can add value", "describe a specific product feature worth paying for", "compare long-term use rather than price alone"], "right": ["a higher price does not always mean better quality", "buyers may pay mainly for a logo", "less expensive products may meet the same needs", "compare reviews, materials and warranty terms"]},
        {"topic": "HOMEWORK · ADVERTISING", "question": "Some people think advertising helps consumers find good products, while others believe ads try to make people buy things they don’t really need. Do you think advertising generally helps or harms consumers? Why?", "a": "Generally helps", "b": "Generally harms", "left": ["discover products that meet an existing need", "learn about useful features or available discounts", "compare alternatives before buying", "verify advertising claims with independent reviews"], "right": ["create pressure to buy unnecessary products", "exaggerate benefits or hide limitations", "encourage impulse purchases through limited-time offers", "explain how repeated ads can influence spending"]}
      ].map(t => <div key={t.topic}><section className="abstract-question-box"><span>{t.topic}</span><h3>{t.question}</h3></section><div className="teacher-speaking-grid abstract-clue-grid"><section><h4>{t.a}</h4><ul className="hyphen-clue-list">{t.left.map(c => <li key={c}>{c}</li>)}</ul></section><section><h4>{t.b}</h4><ul className="hyphen-clue-list">{t.right.map(c => <li key={c}>{c}</li>)}</ul></section></div></div>)}
    </section>
  </>;
}

// Source: Google Doc "document 1", 1IQfF-4Tt6RTadouGKasQmmaTbnliADb6A5Lbt967AYc.
// Only obvious question typos are corrected; the source answer is retained.
const speakingLesson13Questions = [
  "In recent years, many people have raised concerns about the health effects of processed foods. Do you think that in the future more people will reduce their consumption of processed food?",
  "Some believe that young people should be required to learn about traditional culture. Do you agree with this idea, or do you think they should focus on contemporary culture?",
  "Some believe that young people should move out of their parents’ home as soon as they reach adulthood. Do you agree with this idea? Or do you think it’s better for them to stay with their parents longer?",
];

const speakingLesson13ModelAnswer = [
  "I believe that more people will reduce their consumption of processed foods in the future because they are becoming increasingly aware of the importance of healthy eating.",
  "To begin with, people now have easier access to information about the negative health effects of processed foods through social media and the internet. For example, many health experts explain that eating too much processed food can increase the risk of obesity, diabetes, and heart disease. As a result, people are becoming more careful about their food choices.",
  "On top of that, healthier food options are becoming more widely available. For instance, many supermarkets now offer organic products and fresh meals, making it easier for consumers to choose healthier alternatives.",
  "For these reasons, I believe that more people will gradually reduce their consumption of processed foods in the future.",
];

function SpeakingLesson13Material() {
  const topics = [
    { label: "MAIN TOPIC · PROCESSED FOODS", a: "Consumption will decrease", b: "Consumption may remain high", left: ["greater awareness of food choices", "more access to fresh meals and cooking ideas", "give an example of a change in shopping habits"], right: ["convenience for people with busy schedules", "price and availability influence food choices", "awareness does not always lead to changed habits"] },
    { label: "PRACTICE · TRADITIONAL CULTURE", a: "Learn traditional culture", b: "Focus on contemporary culture", left: ["understand family history and cultural identity", "connect with older generations", "describe a festival, craft or custom worth preserving"], right: ["understand current social issues and trends", "develop skills relevant to modern life", "balance traditional knowledge with contemporary interests"] },
    { label: "HOMEWORK · MOVING OUT", a: "Move out at adulthood", b: "Stay with parents longer", left: ["learn to manage money and household tasks", "make independent decisions", "describe how responsibility can build confidence"], right: ["save money while studying or starting a career", "support family members and share responsibilities", "consider readiness and living costs rather than age alone"] },
  ];
  const markModel = (paragraph: string) => paragraph.split(/(I believe that|To begin with,|For example,|As a result,|On top of that,|For instance,|For these reasons,)/g).map((part, index) =>
    /^(I believe that|To begin with,|For example,|As a result,|On top of that,|For instance,|For these reasons,)$/.test(part)
      ? <u className="template-word" key={index}>{part}</u> : part
  );
  return <>
    <section className="full-material speaking-material student-speaking abstract-speaking lesson-thirteen" id="selected-material">
      <div className="material-title-row"><div><span>THREE TEMPLATES · SPEAKING</span><h2>Lesson 13 — Health, Culture and Independence</h2><p className="material-version">Student Page · Processed Foods, Culture &amp; Independence</p></div><button onClick={() => printSpeaking("student")}>Print student page</button></div>
      <p className="instructions">Choose one of the three templates. Fill in the blanks with your own ideas.</p>
      <section className="abstract-complete-template">
        <span>TEMPLATE 1</span>
        <p>
          Personally, I believe ————— because —————.<br />
          From my experience / For example, —————.<br />
          (As a result) —————.<br />
          That’s why I believe —————.
        </p>
      </section>
      <section className="abstract-complete-template">
        <span>TEMPLATE 2</span>
        <p>
          Personally, I believe —————.<br />
          First of all, —————.<br />
          According to —————. (This shows that) —————.<br />
          Also, ————— (which can) —————.<br />
          That’s why I believe —————.
        </p>
      </section>
      <section className="abstract-complete-template">
        <span>TEMPLATE 3</span>
        <p>
          I believe that —————.<br />
          To begin with, —————. (In fact / To be specific) —————.<br />
          On top of that, —————. (In fact / To be specific) —————.<br />
          All things considered, I believe —————.
        </p>
      </section>
      <section className="abstract-example">
        <div className="abstract-question-box"><span>MAIN TOPIC · PROCESSED FOODS</span><h3>{speakingLesson13Questions[0]}</h3></div>
        <div className="abstract-answer-box"><span>MODEL ANSWER</span>{speakingLesson13ModelAnswer.map(paragraph => <p key={paragraph}>{markModel(paragraph)}</p>)}</div>
      </section>
      <section className="abstract-homework abstract-practice"><span>PRACTICE QUESTION · TRADITIONAL CULTURE</span><p>{speakingLesson13Questions[1]}</p></section>
      <section className="abstract-homework"><span>RECORDING HOMEWORK</span><p>{speakingLesson13Questions[2]}</p></section>
    </section>
    <section className="full-material speaking-material teacher-speaking abstract-speaking lesson-thirteen" id="lesson-13-teacher-resource">
      <div className="material-title-row"><div><span>THREE TEMPLATES · SPEAKING</span><h2>Lesson 13 — Health, Culture and Independence</h2><p className="material-version">Teacher’s Resource · Processed Foods, Culture &amp; Independence</p></div><button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button></div>
      <p className="instructions">Help students choose a position and a supporting structure: personal experience, a reference, or two reasons with details. Use specific examples and explain how they support the opinion.</p>
      {topics.map((topic, index) => <div key={topic.label}>
        <section className="abstract-question-box"><span>{topic.label}</span><h3>{speakingLesson13Questions[index]}</h3></section>
        <div className="teacher-speaking-grid abstract-clue-grid">
          <section><h4>{topic.a}</h4><ul className="hyphen-clue-list">{topic.left.map(clue => <li key={clue}>{clue}</li>)}</ul></section>
          <section><h4>{topic.b}</h4><ul className="hyphen-clue-list">{topic.right.map(clue => <li key={clue}>{clue}</li>)}</ul></section>
        </div>
        {index === 0 && <section className="abstract-answer-box"><span>MODEL ANSWER</span>{speakingLesson13ModelAnswer.map(paragraph => <p key={paragraph}>{markModel(paragraph)}</p>)}</section>}
      </div>)}
    </section>
  </>;
}

function AgreementLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=agreement-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".agreement-one-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page agreement-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Discussion and Practice · Topics 1–10</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <p className="instructions">Read each student’s opinion. Then write a short response agreeing with the student and adding your own explanation and example.</p>

        <section className="agreement-basic-structure">
          <span>BASIC STRUCTURE</span>
          <h3>Agreement + Explanation + Example + Result</h3>
          <p>I agree with <strong>[Name]</strong>’s idea because <strong>[reason]</strong>. <strong>To be specific / To explain,</strong> [explanation]. <strong>For example,</strong> [specific example]. <strong>As a result / For this reason,</strong> [result or conclusion].</p>
        </section>

        <div className="agreement-topic-grid">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-topic-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page agreement-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Topics 1–10 &amp; Sample Essays</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <p className="instructions">Each model follows the basic structure: agreement, explanation, example, and result.</p>
        <div className="agreement-teacher-list">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-teacher-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
              <div className="agreement-sample"><b>SAMPLE ESSAY</b><p>{item.sample}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function IncorporatingWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-class-note");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <section className="full-material writing-material discussion-student-page incorporating-class-note" id="selected-material">
      <div className="material-title-row">
        <div><span>CLASS NOTE · TOEFL DISCUSSION WRITING · INTERMEDIATE</span><h2>Incorporating</h2></div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the class note text">{pageCopied ? "✓ Note copied!" : "⧉ Copy class note"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print class note</button>
        </div>
      </div>
      <p className="instructions"><strong>Goal:</strong> Create one connected argument by acknowledging an opposing idea, defending the stronger position, and explaining why it is stronger.</p>
      <section className="discussion-professor incorporating-topic"><span>TOPIC</span><p><strong>Should schools teach environmental education?</strong></p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article><span>BENJAMIN</span><p>Schools should teach environmental education because students need to understand problems such as climate change and pollution.</p></article>
        <article><span>EMMA</span><p>Schools should focus on core subjects because students already have too many classes.</p></article>
      </div>

      <section className="incorporating-structure-page incorporating-structure-one">
        <div className="incorporating-structure-heading"><span>STRUCTURE 1</span><h3>Agreement + Counterargument with “However”</h3><p>Use a clear, direct structure before moving to a more developed response.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · CONCEPT</span><h3>Do not write two separate opinions</h3>
          <div className="incorporating-concept-flow">
            <article><b>Agreement only</b><p>“Benjamin is right.”</p></article>
            <article><b>Counterargument only</b><p>“Emma is wrong.”</p></article>
            <article className="connected-argument"><b>One connected argument</b><p>“Benjamin’s idea is stronger even though Emma has a reasonable point.”</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-attitude">
          <span>STEP 2 · ATTITUDE</span><h3>Acknowledge the concern and offer a solution</h3>
          <p><strong>Emma’s concern is reasonable, but the problem can be solved by incorporating environmental education into existing subjects.</strong></p>
          <p>The goal is not simply to say that the opposing opinion is wrong. Acknowledge the concern, then provide a practical solution.</p>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 3 · TEMPLATE 1</span><h3>Use the direct incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 1</b>
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>INCORPORATED RESPONSE</span><p>I agree with Benjamin’s idea because students need to learn how to protect the planet. Nowadays, we often see news about global warming, excessive waste, the destruction of animals’ habitats, and animal extinction. These have become serious issues throughout the world. Emma mentions that students already have too many classes and that schools do not need to create a new subject. However, environmental topics can be included in existing science classes. Therefore, students can learn how to protect the environment without adding another class.</p></article>

        <section className="incorporating-note-section incorporating-side-clues">
          <span>OTHER CLUES</span><h3>Ideas for each side</h3>
          <div className="discussion-viewpoints">
            <article><span>BENJAMIN’S SIDE</span><ul><li>Students should understand climate change and global warming.</li><li>Excessive waste and pollution damage the planet.</li><li>Habitat destruction can lead to animal extinction.</li><li>Students can learn practical habits such as recycling and saving energy.</li></ul></article>
            <article><span>EMMA’S SIDE</span><ul><li>Students already have crowded class schedules.</li><li>Schools need to give enough time to core subjects.</li><li>A new subject could create more homework and pressure.</li><li>Environmental topics can be taught in existing science classes.</li></ul></article>
          </div>
        </section>
      </section>

      <section className="incorporating-structure-page incorporating-structure-two">
        <div className="incorporating-structure-heading"><span>STRUCTURE 2</span><h3>A More Developed Incorporated Response</h3><p>Connect the opposing view with “although,” evaluate it, and support your position with a specific example.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · COMBINE WITH “ALTHOUGH”</span><h3>Connect the two positions in one sentence</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Combine the ideas</b><p>Although Emma argues that students already have too many classes, I agree with Benjamin because environmental education has an important long-term benefit.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 2 · ADD EVALUATION</span><h3>Explain why your position is stronger</h3>
          <div className="incorporating-evaluation-box">
            <h4>Ways to evaluate the stronger position</h4>
            <div className="evaluation-tags"><span>benefits more people</span><span>has a greater long-term impact</span><span>solves the main problem</span><span>is more practical</span><span>is less expensive</span><span>provides equal opportunities</span></div>
            <p><strong>Evaluation example:</strong> Benjamin’s idea would have a greater long-term impact because environmentally responsible habits can continue throughout adulthood.</p>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 3 · ADD ONE SPECIFIC EXAMPLE</span><h3>Show how the idea could work</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Specific example</b><p>For example, students could learn in science class how reducing plastic use helps protect oceans and wildlife.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 4 · TEMPLATE 2</span><h3>Use the developed incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 2</b>
              <p>I agree with <strong>[Name]</strong> because <strong>[reason or explanation]</strong>. For example, <strong>[specific example]</strong>. Although <strong>[Other Name]</strong> raises a valid point that <strong>[opposing idea]</strong>, I still believe <strong>[your evaluation]</strong> because <strong>[counterargument]</strong>. For example, <strong>[specific example]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>SAMPLE ESSAY · STANDARD VERSION</span><p>I agree with Benjamin that schools should teach environmental education because students need to understand how their actions affect the planet. Although Emma raises a valid point that students already have busy schedules, environmental education does not necessarily require a separate class. Schools could include topics such as recycling, climate change, and energy conservation in science or social studies lessons. For example, students could learn how reducing plastic use helps protect oceans and wildlife. Therefore, schools can teach environmental responsibility without placing too much additional pressure on students.</p></article>

        <section className="incorporating-note-section incorporating-expressions">
          <span>USEFUL EXPRESSIONS</span><h3>Language for incorporation and evaluation</h3>
          <div className="teacher-expression-grid">
            <article><h4>To acknowledge the other side</h4><ul><li>_____ raises a valid point that …</li><li>_____ is right to point out that …</li><li>I understand _____’s concern that …</li><li>Although _____ argues that …</li><li>While _____’s idea may be helpful, …</li></ul></article>
            <article><h4>To defend the stronger position</h4><ul><li>However, this overlooks the fact that …</li><li>Nevertheless, I believe _____’s idea is more practical because …</li><li>Even so, _____ would have a greater impact because …</li><li>This benefit is limited because …</li><li>In contrast, _____ would benefit a wider range of students.</li></ul></article>
          </div>
        </section>
      </section>
    </section>
  );
}

function IncorporatingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const text = `INCORPORATING – LESSON 1
TOEFL Academic Discussion · Intermediate

TOPIC: Should Employees Be Allowed to Work from Home?

PROFESSOR
Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. Should employees be allowed to work from home? Why or why not?

BENJAMIN
I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.

EMMA
I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.

TEMPLATE 1

I agree with [Name]’s idea. This is because [reason and explanation]. For example, [specific example]. [Other Name] mentions / argues that [opposing idea]. However, [counterargument – solution]. Therefore, [conclusion].

STUDENT SAMPLE ESSAY · TEMPLATE 1

I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.`;
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 1</h2><p className="material-version">Should Employees Be Allowed to Work from Home?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. <strong>Should employees be allowed to work from home? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.</p></article>
          <article><span>EMMA</span><p>I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 1</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · WORK FROM HOME</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Employees can save money on transportation, meals, and work clothes.</li>
              <li>Flexible schedules can make it easier to manage childcare or family responsibilities.</li>
              <li>A quiet home environment may help some employees concentrate better.</li>
              <li>Better work-life balance can reduce stress and prevent burnout.</li>
              <li>Companies can hire talented employees who live far from the office.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · WORK IN AN OFFICE</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Face-to-face discussions can reduce misunderstandings.</li>
              <li>Teams can brainstorm ideas and solve urgent problems more quickly.</li>
              <li>New employees can receive training and guidance more easily.</li>
              <li>Regular office contact can strengthen trust and company culture.</li>
              <li>Some employees may feel isolated or become distracted at home.</li>
            </ul>
          </article>
        </div>

      </section>
    </>
  );
}

function IncorporatingLesson2Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-two-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-two-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 2</h2><p className="material-version">Should Public Transportation Be Free?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Some cities are considering making buses and trains free for everyone. Supporters believe this would benefit residents and reduce traffic, while others worry about the cost. <strong>Should public transportation be free? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think public transportation should be free because it would help people save money and encourage them to drive less. This could reduce traffic congestion and air pollution in cities.</p></article>
          <article><span>EMMA</span><p>I do not think public transportation should be completely free because operating buses and trains is expensive. Without ticket income, the government might have to raise taxes or reduce the quality of transportation services.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because free public transportation would help people save money and reduce the number of cars on the road. For example, more workers might take buses or trains instead of driving to work, which could decrease traffic congestion and air pollution. Emma mentions that operating public transportation is expensive and that the government might have to raise taxes. However, cities could cover some of the cost by charging tourists or using money collected from parking fees. Therefore, making public transportation free for local residents could create cleaner and less crowded cities.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-two-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 2</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · FREE PUBLIC TRANSPORTATION</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Low-income residents, students, and older adults could travel more easily.</li>
              <li>Families could spend less money on fuel, parking, and transportation fares.</li>
              <li>Fewer private cars could reduce traffic congestion during rush hour.</li>
              <li>Lower vehicle emissions could improve air quality in crowded cities.</li>
              <li>Better access to transportation could help people reach jobs, schools, and hospitals.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · KEEP TICKET FARES</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Ticket income helps pay for fuel, maintenance, and employees’ salaries.</li>
              <li>The government might have to raise taxes to replace lost fare revenue.</li>
              <li>Free services could become overcrowded, especially during rush hour.</li>
              <li>A lack of funding could lead to fewer routes or less frequent service.</li>
              <li>Discounted fares for residents in need may be fairer than free transportation for everyone.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

function IncorporatingLesson3Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-3#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-three-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-three-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 3</h2><p className="material-version">Improving the Education System</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Over the next few weeks, we are going to explore ways to improve the education system. <strong>Which measure is more important for improving the quality of education: providing more training opportunities for existing teachers or hiring more teachers? Why?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think schools should hire more teachers because smaller classes allow teachers to give students more individual attention. As a result, students can receive better support and improve their academic performance.</p></article>
          <article><span>EMMA</span><p>I believe providing more training opportunities for current teachers is more important. With better training, teachers can learn new teaching methods and manage their classrooms more effectively, improving learning without hiring many new teachers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because hiring more teachers can reduce class sizes and allow students to receive more individual attention. For example, a teacher with fewer students can spend more time explaining difficult concepts and giving personal feedback. Emma argues that current teachers should receive more training. However, even well-trained teachers cannot effectively help every student if their classes are too large. Therefore, hiring more teachers is the better solution for improving the quality of education.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-three-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · INTERMEDIATE</span><h2>Incorporating – Lesson 3</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article><span>BENJAMIN · HIRE MORE TEACHERS</span><h3>Benjamin Side</h3><ul><li>reduce class size</li><li>give individual attention</li><li>monitor students more closely</li><li>improve classroom discipline</li><li>increase student participation</li><li>improve academic performance</li></ul></article>
          <article><span>EMMA · PROVIDE MORE TRAINING</span><h3>Emma Side</h3><ul><li>learn new teaching methods</li><li>improve classroom management</li><li>use technology effectively</li><li>stay updated with educational trends</li><li>improve teaching quality</li><li>cost-effective in the long term</li></ul></article>
        </div>
        <section className="writing-sample incorporating-lesson-sample">
          <span>ORIGINAL MODEL ESSAY</span>
          <p>In my opinion, employing additional teachers should be prioritized over training to upgrade the education system. The main reason is that it would lead to reduced class sizes and alleviate the workload of each teacher. This would allow teachers to focus on improving the overall quality of education instead of becoming overwhelmed and fatigued, which can adversely affect student learning outcomes.</p>
          <p>Moreover, reducing class sizes can also optimize classroom management and discipline. With fewer students to supervise, teachers can more easily monitor student behavior and intervene in problematic situations.</p>
          <p>For example, research has shown that teachers with smaller classes are better able to provide individual attention to each student, which has been demonstrated to yield elevated academic performance. This is a natural consequence of students taking part in more engaging lessons within smaller-sized classes.</p>
        </section>
      </section>
    </>
  );
}

function UniversitySpendingWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=university-spending#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – University Spending</h2>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then use the basic structure to plan a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Funding for education is a really hot topic nowadays, so today we’re going to talk about how universities use their limited resources. In the discussion board, please respond to the following question: <strong>Should universities prioritize funding academic facilities like libraries, or is it okay to spend just as much money on sports and athletic programs?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>RACHEL</span>
          <p>I think universities should prioritize funding for libraries. Libraries are essential for academic research, and they provide students with access to information and resources that they might not have otherwise. Investing in libraries can also help attract and retain the most talented professors, which can ultimately benefit the universities as a whole. Sports, on the other hand, appeal to just a few people.</p>
        </article>
        <article>
          <span>MIKE</span>
          <p>While I agree that libraries are important, I think that sports programs should also be a priority for universities. Sports can bring the campus community together, even if that just means they attend sports and cheer for their favorite athletes. Meanwhile, among the athletes themselves, sports promote teamwork and leadership skills. Additionally, successful sports programs can generate revenue for the university and boost its reputation.</p>
        </article>
      </div>
      <section className="discussion-template">
        <span>BASIC ESSAY STRUCTURE</span>
        <h3>Combine Agreement + Counterargument</h3>
        <div className="discussion-template-steps">
          <article><b>1. Give your opinion</b><p>I agree with __________’s opinion because ______________________________.</p></article>
          <article><b>2. Support the opinion</b><p>He/She mentions that ________________________________________________.</p><p>I would add that _________________________________________________.</p></article>
          <article><b>3. Give an example</b><p>For example, _____________________________________________________.</p><p>As a result, ______________________________________________________.</p></article>
          <article><b>4. Add a counterargument</b><p>__________ <strong>raises a valid point that / argues that</strong> _________________________________.</p><p>However, _________________________________________________________.</p></article>
        </div>
        <div className="discussion-complete-template">
          <b>Complete Template</b>
          <p>I agree with <u>__________</u>’s opinion because <u>____________________</u>. He/She mentions that <u>____________________</u>. I would add that <u>____________________</u>. For example, <u>____________________</u>. As a result, <u>____________________</u>. <u>__________</u> <strong>raises a valid point that / argues that</strong> <u>____________________</u>. However, <u>____________________</u>.</p>
        </div>
      </section>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAYS · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – University Spending</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essays</button>
      </div>
      <p className="instructions">Use these models after students have completed the student page. Each response combines agreement, support, an example, and a counterargument.</p>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 1 · PRIORITIZE ACADEMIC FACILITIES</span>
        <p>I agree with Rachel’s opinion because universities should prioritize academic facilities. She mentions that libraries give students access to information and research resources. I would add that modern libraries also provide technology, quiet study spaces, and academic support that can benefit the whole student body. For example, students who cannot afford expensive databases or a quiet place to study at home can use these services on campus. Mike raises a valid point that athletic events bring people together. However, universities can build school spirit through more cost-effective activities, such as campus festivals, instead of spending a large amount of money on one football team.</p>
      </section>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 2 · SUPPORT ATHLETIC PROGRAMS</span>
        <p>I agree with Mike’s opinion that universities should provide strong financial support for athletic programs. He mentions that sports can unite the campus community, and I would add that successful teams often maintain graduates’ connection to their university. For example, alumni may return to watch important games, donate money, and support student scholarships. Rachel raises a valid point that libraries benefit a large number of students. However, funding does not have to be an either-or choice. Revenue from ticket sales, sponsorships, and broadcasts can help athletic programs cover some of their own costs while the university continues investing in essential academic facilities.</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 1 – Teacher’s Clues &amp; Useful Expressions</h2>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues">
        <article>
          <span>RACHEL · PRIORITIZE ACADEMIC FACILITIES</span>
          <h3>Other Clues for Rachel’s Opinion</h3>
          <ul>
            <li>Libraries give all students access to books, journals, databases, technology, and quiet study spaces.</li>
            <li>Better academic facilities can improve research and the overall quality of education.</li>
            <li>Strong libraries and laboratories may attract talented students and professors.</li>
            <li>Academic resources benefit the whole student body, while expensive athletic programs directly serve fewer students.</li>
          </ul>
        </article>
        <article>
          <span>MIKE · SUPPORT ATHLETIC PROGRAMS</span>
          <h3>Other Clues for Mike’s Opinion</h3>
          <ul>
            <li>Sports create school spirit and bring students, staff, alumni, and local supporters together.</li>
            <li>Student athletes develop teamwork, discipline, leadership, time-management skills, and healthy habits.</li>
            <li>Successful teams can attract applicants and strengthen the university’s public reputation.</li>
            <li>Ticket sales, sponsorships, broadcasts, and alumni donations may generate revenue for the university.</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important consideration is that …</li>
              <li>This should be a priority because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, investing in ___ can …</li>
              <li>This gives students access to …</li>
              <li>As a result, the university can …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, there are more cost-effective ways to …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>prioritize / allocate funding for academic facilities</li>
              <li>provide access to academic resources</li>
              <li>strengthen the campus community / promote school spirit</li>
              <li>generate revenue / boost the university’s reputation</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab6-sample">
        <span>ORIGINAL SAMPLE ESSAY · GOOGLE DOC TAB 6</span>
        <p>In my opinion, universities should spend more money on academic facilities. I’m convinced that they also help schools recruit the best possible students, which improves their whole academic environment. Everyone enjoys classes a lot when their classmates are intelligent and devoted to their studies, so this seems like an obvious choice to make. Mike raised the relevant point that athletic events bring people close together, but he didn’t mention that there are other ways to do that which are much more affordable. For example, organizing a campus festival is a more cost-effective way to help students bond than funding an entire football team.</p>
      </section>
    </section>
    </>
  );
}

function AnimalsInZoosWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=animals-in-zoos#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Animals in Zoos</h2>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then use the basic structure to plan a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Animal rights are grounded in legal and moral principles, and they have inspired an ongoing debate in biology. One issue that continually arises is whether animals should be kept in zoos. Some people argue that zoos protect animals, while others insist that animals should live in their natural habitats. <strong>What do you think about zoos? Are they beneficial or harmful to animals? Why?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>KIM</span>
          <p>I think zoos are beneficial to animals. For one thing, zoos offer veterinary care for sick animals that have been injured or abandoned in the wild. Zoos also provide a safe environment for endangered species to breed and have saved many species from extinction. Modern zoos emphasize conservation and education, and they offer many opportunities to learn about the animals there.</p>
        </article>
        <article>
          <span>DAVID</span>
          <p>I strongly disagree with Kim’s claim that zoos prioritize conservation and education. In my opinion, they are operated mainly to entertain people at the expense of animals. Animals confined in zoos do not have the space that they would have in their natural habitats. Their small exhibition areas are designed to help visitors see them, not to allow the animals to live and behave as they would in the wild.</p>
        </article>
      </div>
      <section className="discussion-template">
        <span>BASIC ESSAY STRUCTURE</span>
        <h3>Combine Agreement + Counterargument</h3>
        <div className="discussion-template-steps">
          <article><b>1. Give your opinion</b><p>I agree with __________’s opinion because ______________________________.</p></article>
          <article><b>2. Support the opinion</b><p>He/She mentions that ________________________________________________.</p><p>I would add that _________________________________________________.</p></article>
          <article><b>3. Give an example</b><p>For example, _____________________________________________________.</p><p>As a result, ______________________________________________________.</p></article>
          <article><b>4. Add a counterargument</b><p>__________ <strong>raises a valid point that / argues that</strong> _________________________________.</p><p>However, _________________________________________________________.</p></article>
        </div>
        <div className="discussion-complete-template">
          <b>Complete Template</b>
          <p>I agree with <u>__________</u>’s opinion because <u>____________________</u>. He/She mentions that <u>____________________</u>. I would add that <u>____________________</u>. For example, <u>____________________</u>. As a result, <u>____________________</u>. <u>__________</u> <strong>raises a valid point that / argues that</strong> <u>____________________</u>. However, <u>____________________</u>.</p>
        </div>
      </section>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAYS · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Animals in Zoos</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essays</button>
      </div>
      <p className="instructions">Compare two complete responses. Notice how each writer supports one classmate’s position and answers the opposing viewpoint.</p>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 1 · ZOOS ARE HARMFUL</span>
        <p>I agree with David’s opinion. He mentions that zoos do not give animals enough space. For example, when I visited a zoo with my family, I saw killer whales living in a very small enclosure. They repeatedly struck their heads against the wall, which appeared to be a sign of stress. Kim argues that zoos provide opportunities to learn about animals. However, zoos are not always the best places for education because visitors cannot observe animals hunting, roaming, or behaving naturally. Documentaries can show animals in their real habitats and provide more detailed information about their diets, social behavior, and survival skills.</p>
      </section>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 2 · ZOOS ARE BENEFICIAL</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environments where endangered species can breed and sick animals can receive care. For example, polar bears are losing their natural habitats because Arctic ice is melting as a result of global warming. Well-managed zoos can protect some of these animals, provide veterinary treatment, and support breeding programs. David raises a valid concern that zoos may not give animals enough space. However, many modern zoos are creating larger, more natural environments, such as safari parks and spacious aquatic habitats, to reduce animals’ stress and improve their quality of life.</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING · ADVANCED</span>
          <h2>Lesson 2 – Teacher’s Clues &amp; Useful Expressions</h2>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues">
        <article>
          <span>KIM · ZOOS ARE BENEFICIAL</span>
          <h3>Other Clues for Kim’s Opinion</h3>
          <ul>
            <li>Rescue centers can protect injured or orphaned animals that could not survive in the wild.</li>
            <li>Scientists can study animal health and reproduction, then use the findings in wildlife-conservation programs.</li>
            <li>Seeing endangered animals in person can make visitors care more about habitat loss and support conservation.</li>
            <li>Carefully managed breeding programs can increase endangered populations and sometimes return animals to protected habitats.</li>
          </ul>
        </article>
        <article>
          <span>DAVID · ZOOS ARE HARMFUL</span>
          <h3>Other Clues for David’s Opinion</h3>
          <ul>
            <li>Captive animals may lose natural skills such as hunting, migrating, finding food, and raising their young.</li>
            <li>Unnatural spaces can cause stress behaviors, including pacing, rocking, or repeatedly striking enclosure walls.</li>
            <li>When ticket sales are the priority, popular animals may receive attention while less attractive endangered species are ignored.</li>
            <li>Many zoo-born animals can never be released, so breeding them does not always restore wild populations.</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important point is that …</li>
              <li>This is especially important because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, well-managed zoos can …</li>
              <li>This can lead to …</li>
              <li>As a result, animals may …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, this concern can be addressed by …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>provide veterinary care / protect endangered species</li>
              <li>support breeding and conservation programs</li>
              <li>recreate more natural habitats / improve animals’ quality of life</li>
              <li>show signs of stress / prioritize entertainment over animal welfare</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 1 · GOOGLE DOC TAB 7</span>
        <p>I agree with David’s opinion. He mentions that zoo do not have the space enough to animal. In my case, I went to the zoo with my family last week. I saw three killer whales that live in a small space. They often show stressful behavior such as striking their head toward the wall. Some experts say that Killer whales living in a zoo, whose life expectancy is shorter than those living in the wilds.</p>
        <p>Kim mentions that zoos provide many chances to learn about the animals. However, zoos are not a good place to educate. We can see them real animals but we cannot see their wilderness because they can’t run, or hunt in the zoos. If you want to learn about an animal, documentaries are better sources. There are many points of animal’s diet or hunting.</p>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 2 · GOOGLE DOC TAB 7</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environment for endangered species to breed and care for sick animals. For example, Now polar bears do not have a place to live in. Polar bear’s habitat are melting because of global warming. So zoos are helping a polar bear to breed well and they also care many other endangered animals.</p>
        <p>David mentions that zoos does not have the space to enough to animals. However, recently, zoos are making large spaces for animals to reduce their stresses such as safaris and aquariums. There are also similar with their habitats.</p>
      </section>
    </section>
    </>
  );
}

function EmailWritingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Volunteer Club Invitation</h2></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={() => printEmailWriting("student")}>Print student page</button>
          </div>
        </div>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You will have <strong>seven minutes</strong> to read the instructions and write the email.</p>
          <p>You are a member of the university Volunteer Club. The club is looking for new members this semester, and you want to invite your classmates to join.</p>
          <p><strong>Write an email to your classmate, Gabriel.</strong> In your email, do the following:</p>
          <ul><li>Explain the purpose of the Volunteer Club.</li><li>Describe the main activities of the club.</li><li>Provide the date, time, and location of the first meeting.</li></ul>
        </section>
        <section className="email-form-section">
          <div className="section-kicker">STUDENT WRITING FORM</div><h3>Build Your Email in Five Parts</h3>
          <div className="email-form-grid">
            <article><b>1. Greeting</b><p>Hi Gabriel,</p></article>
            <article><b>2. Friendly Opening</b><p>How’s your week going?</p><div className="email-writing-line" /></article>
            <article><b>3. Purpose</b><p>I’m writing because our university’s Volunteer Club is __________.</p><div className="email-writing-line" /></article>
            <article><b>4. Details</b><p>We usually __________. Our first meeting is __________ at __________ in __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
            <article><b>5. Friendly Closing</b><p>It would be great if you could join us!</p><p>Best,<br />__________</p></article>
          </div>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>SAMPLE 1</span><div className="email-paper">
            <p>Hi Gabriel,</p>
            <p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p>
            <p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p>
            <p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p>
            <p>Best,<br />Lee</p>
          </div></article>
        </section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Clues &amp; Sample Emails</h2></div>
          <button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Purpose</h3><ul><li>give back to the local community</li><li>help people who need support</li><li>make the neighborhood a better place</li><li>bring students together through service</li></ul></section>
          <section><h3>Clues: Activities</h3><ul><li>tutor younger students</li><li>organize food or clothing drives</li><li>help at local schools</li><li>clean parks or public spaces</li><li>visit elderly people</li></ul></section>
          <section><h3>Clues: Meeting Details</h3><ul><li>Friday, May 1st</li><li>5:00 p.m.</li><li>Student Hall, Room 202</li><li>invite Gabriel in a friendly way</li></ul></section>
          <section><h3>Useful Expressions</h3><ul><li>I’m writing because …</li><li>The club is all about …</li><li>We do things like …</li><li>Our first meeting will be held …</li><li>You should definitely swing by if you’re free.</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students must cover all three task points.</li><li>Use a friendly tone because the recipient is a classmate.</li><li>Keep the opening and closing short so there is enough time for the required details.</li><li>Encourage clear paragraphs: purpose, activities, then meeting information.</li></ul></section>
        <section className="email-samples">
          <article><span>SAMPLE 1 · BASIC FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p><p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p><p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p><p>Best,<br />Lee</p></div></article>
          <article><span>SAMPLE 2 · NATURAL FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because I’m part of the Volunteer Club on campus, and we’re trying to recruit some new faces this term. The whole point of the club is to tackle local issues and make the neighborhood a bit better.</p><p>We’re usually pretty busy with activities like organizing food drives or tutoring younger students. It’s honestly rewarding, and it looks good on a résumé, too!</p><p>Anyway, we’re having a kickoff meeting on Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. You should definitely swing by if you’re free.</p><p>Catch you later,<br />Lee</p></div></article>
        </section>
      </section>
    </>
  );
}

function RecommendationLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const sampleOne = <div className="email-paper"><p>Hi Zack,</p><p>It’s so exciting to hear that you’re visiting my city next month! Let me recommend some local places to help you enjoy your trip.</p><p>First, you don’t want to miss Gyeongbokgung Palace in the center of Seoul. You should also check out the trendy streets and fashion stores in Hongdae. You can watch street performances and live shows there, too.</p><p>For food, I recommend trying Korean barbecue. I’ll text you the location of a restaurant that my family often visits. You’re going to love the grilled pork belly and side dishes.</p><p>Finally, one useful tip is to carry a little cash. Cards are widely accepted, but some street markets and smaller shops still prefer cash. I hope this helps you plan your trip!</p><p>Best,<br />Lee</p></div>;
  const sampleTwo = <div className="email-paper"><p>Hi Zack,</p><p>I’m so excited to hear that you’re finally visiting New Zealand! If you enjoy the outdoors, you must visit Aoraki / Mount Cook. It is the country’s highest mountain, and the view of the snow-capped peaks reflected in the glacier lakes is absolutely breathtaking. Even if you aren’t an experienced climber, the walking tracks around the base are very accessible.</p><p>For food, you should visit a local bakery and try a mince-and-cheese pie, which is a classic Kiwi favorite. For dessert, don’t miss hokey pokey ice cream—vanilla ice cream mixed with crunchy honeycomb pieces.</p><p>Finally, the weather can be unpredictable, so pack several layers and always carry a waterproof jacket. The sun is also very strong, even on cloudy days, so remember to use sunscreen.</p><p>I hope you have an amazing trip!</p><p>Best,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · TRIP 1</span><p>Your close friend Zack is planning to visit your city for the first time next month. He has asked you for recommendations to make his trip enjoyable.</p><p><strong>Write an email to Zack.</strong> In your email, do the following:</p><ul><li>Recommend places he should visit.</li><li>Suggest local food he should try.</li><li>Give advice for traveling in your country.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Recommendation Email</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Zack,<br />I’m so excited that you’re visiting __________!</p></article>
          <article><b>2. Places</b><p>You should visit __________ because __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Local Food</b><p>I recommend trying __________. It is __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Travel Advice</b><p>One useful tip is to __________. Also, remember to __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have an amazing trip!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Places</h3><ul><li>a traditional palace or temple</li><li>a famous mountain or national park</li><li>a shopping or entertainment district</li><li>a museum, market, beach, or scenic viewpoint</li></ul></section>
          <section><h3>Clues: Local Food</h3><ul><li>a popular barbecue restaurant</li><li>street food at a traditional market</li><li>a local bakery or regional specialty</li><li>a traditional dessert or ice cream flavor</li></ul></section>
          <section><h3>Clues: Travel Advice</h3><ul><li>carry some cash</li><li>use public transportation</li><li>pack for changing weather</li><li>bring sunscreen or a waterproof jacket</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>You don’t want to miss …</li><li>You should definitely check out …</li><li>I highly recommend trying …</li><li>One useful tip is to …</li><li>Remember to …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly cover places, food, and travel advice.</li><li>Each recommendation should include a short reason or useful detail.</li><li>Use a warm, friendly tone because Zack is a close friend.</li><li>Organize the email into short paragraphs so it is easy to follow.</li></ul></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>
    </>
  );
}

function RecommendationLesson2Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const levelTwo = <div className="email-paper"><p>Hi Daniel,</p><p>I was so happy to hear that you’re planning a special dinner for your family this weekend. If you’re looking for a unique place in the neighborhood, I highly recommend a restaurant called The Green Garden.</p><p>I think it’s a perfect choice for a celebration because of its incredible atmosphere. The restaurant uses soft, colorful lighting that changes with each course, and it plays relaxing ambient sounds that make you feel as if you’re dining in nature. It creates a calm and sophisticated environment that your family will definitely enjoy.</p><p>When you go, you should try their sweet-and-sour pork. It has a perfectly crispy texture on the outside and a balanced sauce that isn’t too heavy. I also suggest ordering the steamed vegetable dumplings, which are a great starter for a big group.</p><p>I’m sure you’ll have a memorable evening there. Have a wonderful time with your family!</p><p>Best regards,<br />Lee</p></div>;
  const levelThree = <div className="email-paper"><p>Dear Daniel,</p><p>I was thrilled to hear that you’re organizing a special dinner for your family this weekend! Given the importance of the occasion, I highly suggest booking a table at The Green Garden, a local gem known for its exceptional atmosphere.</p><p>What sets this restaurant apart is its unique sensory design. It uses subtle, dynamic lighting that changes with the timing of each course, complemented by soothing ambient sounds that create a tranquil natural atmosphere. This combination produces a sophisticated yet intimate setting that would be ideal for a meaningful family gathering.</p><p>Regarding the menu, I suggest prioritizing the signature sweet-and-sour pork. It is renowned for the contrast between its perfectly crisp exterior and its rich, well-balanced sauce. For a shared dish, the locally sourced vegetable platter is also an excellent accompaniment.</p><p>I’m confident that your family will find the experience truly memorable. Please let me know if you decide to go—I’d love to hear your thoughts!</p><p>Warm regards,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2</h2></div><div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div></div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · RESTAURANT</span><p>Your friend Daniel is planning a special family dinner this weekend. He has asked whether there are any good restaurants in the neighborhood.</p><p><strong>Write an email to Daniel.</strong> In your email, do the following:</p><ul><li>Recommend a restaurant for the special dinner.</li><li>Explain why it is a good choice for the occasion.</li><li>Suggest dishes that Daniel and his family should try.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Restaurant Recommendation</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Daniel,<br />I was happy to hear that __________.</p></article>
          <article><b>2. Restaurant</b><p>I highly recommend __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Why It Fits</b><p>It’s a great choice because __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Dishes</b><p>You should try __________. I also suggest __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have a memorable evening!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples student-email-sample"><article><span>SAMPLE 1 · LEVEL 2</span>{levelTwo}</article></section>
      </section>
      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Restaurant</h3><ul><li>a quiet Italian restaurant</li><li>a traditional Korean restaurant</li><li>a family-style Chinese restaurant</li><li>a local restaurant with private rooms</li></ul></section>
          <section><h3>Clues: Why It Is Suitable</h3><ul><li>a calm and elegant atmosphere</li><li>friendly service and comfortable seating</li><li>enough space for a family group</li><li>a special menu for celebrations</li></ul></section>
          <section><h3>Clues: Dishes</h3><ul><li>a signature main dish</li><li>dumplings or soup as a starter</li><li>a shared vegetable or meat platter</li><li>a popular dessert</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>I highly recommend …</li><li>It would be a perfect choice because …</li><li>What sets this restaurant apart is …</li><li>You should definitely try …</li><li>I also suggest ordering …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly name a restaurant and connect it to the special occasion.</li><li>Give at least one specific reason about atmosphere, service, or seating.</li><li>Recommend two dishes and briefly describe one of them.</li><li>Keep the tone friendly and enthusiastic.</li></ul></section>
        <section className="email-samples"><article><span>LEVEL 2 SAMPLE</span>{levelTwo}</article><article><span>LEVEL 3 SAMPLE</span>{levelThree}</article></section>
      </section>
    </>
  );
}

const quiz = [
  { q: "Why does Sydelle suddenly become important to the other heirs?", a: ["She knows where Westing hid his money.", "She made a copy of the will in shorthand.", "She saw the murderer leave the mansion.", "She owns every pair’s clues.", "She was Westing’s private secretary."] },
  { q: "What does Chris begin to suspect about some clue words?", a: ["They may point to the names of heirs.", "They form Westing’s factory address.", "They describe the room where Westing died.", "They give directions to a key.", "They must be read in a mirror."] },
  { q: "What does Theo suggest the heirs should do with their clues?", a: ["Destroy them.", "Give them to Judge Ford.", "Pool them so everyone can study the full set.", "Trade them only for money.", "Send them to a newspaper."] },
  { q: "Why does Doug doubt Theo’s plan will work?", a: ["He thinks the clues are meaningless.", "He believes the heirs are too greedy to share.", "He fears the police will stop the game.", "He wants to leave Sunset Towers.", "He has lost his clues."] },
  { q: "What makes Judge Ford question whether Westing was actually murdered?", a: ["Westing had no enemies.", "No body was found.", "A powerful man like Westing could have arranged protection.", "The will never mentions a murderer.", "The police arrested a suspect."] },
  { q: "What does Judge Ford believe may be true about one heir?", a: ["The heir committed some other wrong against Westing.", "The heir wrote the will.", "The heir does not want the inheritance.", "The heir solved every clue.", "The heir plans to leave the country."] },
  { q: "Why does Judge Ford decide to investigate the heirs?", a: ["She wants to win before Sandy.", "She wants justice, not revenge, to guide the result.", "She wants to prove the will is illegal.", "She wants to help Grace.", "She wants to publish a story."] },
  { q: "What do Angela and Sydelle discover at Sydelle’s apartment?", a: ["The clues have been replaced.", "A stranger is waiting.", "The door is open and Sydelle’s notebook is gone.", "The apartment is empty.", "A message from Westing is on the table."] },
  { q: "How do the tenants begin communicating publicly in Sunset Towers?", a: ["They leave notes on the elevator wall.", "They use the intercom.", "They meet in the lobby.", "They send letters through Crow.", "They post in the restaurant."] },
  { q: "Why do Angela and Sydelle plan to dress alike at Judge Ford’s party?", a: ["To confuse Grace.", "To test their idea about twins.", "To hide from the thief.", "To look like Westing’s daughters.", "To distract the heirs."] },
];

function LiteratureMaterial({ kind }: { kind: string }) {
  return (
    <section className="full-material" id="selected-material">
      <div className="material-title-row">
        <div><span>THE WESTING GAME · CHAPTER 8</span><h2>{kind}</h2></div>
        <button onClick={() => printCurrentPage()}>Print this material</button>
      </div>

      {kind === "Vocabulary List" && (
        <>

          <div className="vocab-table" role="table" aria-label="Chapter 8 vocabulary">
            <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
            {vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
          </div>
        </>
      )}

      {kind === "Vocabulary Test" && (
        <div className="vocabulary-test">
          <section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>
            {vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>
            {vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might a <strong>clandestine</strong> act or a deliberate <strong>subterfuge</strong> incriminate one of the heirs? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section>
        </div>
      )}

      {kind === "Quiz" && (
        <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>
      )}

      {kind === "Short Answer" && (
        <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 8.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s notebook valuable to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Compare Theo’s approach to the game with Judge Ford’s approach. What does each person want to do?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>How does the theft of Sydelle’s notebook increase suspicion and tension among the heirs?</h3><div className="writing-lines" /></li></ol></>
      )}

      {kind === "Essay" && (
        <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt with your group.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does Sydelle change from an ignored tenant into an important heir?</li><li>Compare cooperation and competition in Chapter 8.</li><li>How does the stolen notebook create suspense?</li><li>Why is Judge Ford concerned about justice rather than revenge?</li><li>How does the “twin” idea show the importance of wordplay in the game?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Should the heirs share their clues? Explain why or why not.</li><li>Can a competition be fair when the prize is extremely valuable?</li></ol></div></div><div className="writing-lines long" /></>
      )}

      {kind === "Teacher Materials" && (
        <div className="teacher-key">
          <h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the English definitions or accurate Korean meanings from the vocabulary list.</p><p><strong>Part C sample:</strong> A clandestine theft could incriminate an heir because it shows secret access to Sydelle’s apartment and a motive to obtain her transcription. However, the act might also be a subterfuge designed to make an innocent person appear guilty.</p>
          <h3>Quiz Answer Key</h3><div className="answer-strip">{["1. B", "2. A", "3. C", "4. B", "5. C", "6. A", "7. B", "8. C", "9. A", "10. B"].map((answer) => <b key={answer}>{answer}</b>)}</div>
          <h3>Short-Answer Sample Answers</h3>
          <ol><li>Sydelle’s notebook contains her shorthand copy of the will. The exact wording may contain clues that the heirs cannot remember.</li><li>Theo wants the heirs to cooperate by pooling their clues. Judge Ford prefers to investigate independently so that justice—not Westing’s revenge—guides the outcome.</li><li>The theft proves that someone will invade another heir’s private space to gain an advantage. It makes the heirs less willing to trust one another.</li></ol>
          <h3>Teaching Notes</h3><ul><li>Focus: cooperation versus competition, justice versus revenge, and rising suspense.</li><li>Ask students to support each answer with a Chapter 8 event.</li><li>Simpler version: give students the word bank <em>notebook, will, clues, trust, justice</em>.</li></ul>
          <h3>Essay Talking Points</h3><p>Strong responses should explain how the notebook changes Sydelle’s social position, how secrecy increases tension, and how Judge Ford introduces a moral question about the game.</p>
        </div>
      )}
    </section>
  );
}

const chapter7Vocabulary = [
  ["stipulation", "a condition or requirement stated in an agreement", "규정, 조건"],
  ["beneficiary", "a person who receives money or property", "수혜자, 상속인"],
  ["disburse", "to pay out money from a fund", "지급하다"],
  ["forfeit", "to lose or give up something as a penalty", "몰수당하다, 포기하다"],
  ["incompetence", "lack of the ability needed to do something successfully", "무능력"],
  ["contemplate", "to think carefully about something", "숙고하다"],
  ["scrutinize", "to examine something very carefully", "면밀히 조사하다"],
  ["ambiguous", "having more than one possible meaning", "모호한"],
  ["implicate", "to show that someone may be involved in wrongdoing", "연루시키다"],
  ["adversary", "a person or group that competes against another", "상대, 적수"],
];

const chapter7Quiz = [
  { q: "How many teams of heirs are formed?", a: ["Four", "Six", "Eight", "Ten", "Sixteen"] },
  { q: "Which pair is absent when the teams are announced?", a: ["Jake Wexler and Madame Hoo", "Turtle and Flora Baumbach", "Judge Ford and Sandy", "Angela and Sydelle", "Crow and Otis Amber"] },
  { q: "How much money does each team present receive?", a: ["$1,000", "$5,000", "$10,000", "$20,000", "$100,000"] },
  { q: "What does each team receive with its money?", a: ["A key to the mansion", "A set of word clues", "A copy of Westing’s diary", "A map of Sunset Towers", "A list of suspects"] },
  { q: "Why do Angela and Sydelle pay close attention to the other heirs?", a: ["They want to identify every chess player.", "They hope to learn the other teams’ clues.", "They plan to leave the game.", "They suspect the lawyer is lying.", "They want to protect Turtle."] },
  { q: "What unusual name does Otis use for his partnership with Crow?", a: ["Doctor and Judge", "Mother and Son", "King Amber and Queen Crow", "North and South", "Sun and Moon"] },
  { q: "What important request does Ed Plum refuse?", a: ["A larger check", "A different partner", "A copy of the will", "Permission to leave", "A police investigation"] },
  { q: "Why is Sydelle’s shorthand especially valuable?", a: ["It records the wording of the will.", "It reveals the stock prices.", "It identifies the murderer.", "It translates Madame Hoo’s words.", "It contains Westing’s signature."] },
  { q: "What warning does the will give the heirs?", a: ["The house will be sold.", "Not everyone is who they say they are.", "Only one team received real clues.", "The game will end that night.", "The lawyer is the murderer."] },
  { q: "What activity quietly continues during the reading and discussion?", a: ["A stock-market broadcast", "A chess game", "A police interview", "A card game", "A secret vote"] },
];

function Chapter7Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch7 ", "");
  return <section className="full-material" id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 7</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
    {section === "Vocabulary List" && <><div className="vocab-table" role="table" aria-label="Chapter 7 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter7Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
    {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>{chapter7Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter7Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might an <strong>ambiguous</strong> clue <strong>implicate</strong> an innocent heir? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section></div>}
    {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter7Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
    {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 7.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s shorthand record important to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>How does pairing the heirs increase both cooperation and conflict?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the warning about false identities add to the mystery?</h3><div className="writing-lines" /></li></ol></>}
    {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the structure of the will turn inheritance into a competition?</li><li>Analyze the meaning of “It’s not what you have, it’s what you don’t have that counts.”</li><li>How does Chapter 7 develop the theme of uncertain identity?</li><li>Why is Sydelle’s decision to record the will important to the plot?</li><li>How does the unfinished chess game create suspense or foreshadowing?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Would you trust a randomly assigned partner in a high-stakes game?</li><li>Does competition encourage clever thinking or dishonest behavior?</li></ol></div></div><div className="writing-lines long" /></>}
    {section === "Teacher Materials" && <div className="teacher-key"><h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the definitions or accurate Korean meanings from the Chapter 7 vocabulary list.</p><p><strong>Part C sample:</strong> An ambiguous clue can have several meanings, so an heir may interpret it as another person’s name. Without stronger evidence, that interpretation could wrongly implicate an innocent player.</p><h3>Quiz Answer Key</h3><div className="answer-strip">{["1. C", "2. A", "3. C", "4. B", "5. B", "6. C", "7. C", "8. A", "9. B", "10. B"].map(answer => <b key={answer}>{answer}</b>)}</div><h3>Short-Answer Sample Answers</h3><ol><li>Sydelle recorded the will in shorthand while everyone else only listened. Her notes may preserve exact wording that contains hidden clues.</li><li>Each heir must cooperate with a partner, but every pair competes against the other teams. This arrangement creates alliances while also encouraging secrecy.</li><li>The warning makes every character’s identity seem uncertain. It encourages readers and heirs to question appearances and possible disguises.</li></ol><h3>Teaching Notes</h3><ul><li>Focus: rules of the game, paired competition, unreliable appearances, and wordplay.</li><li>Ask students to track what each team receives and what information remains missing.</li><li>Simpler version word bank: <em>will, partner, clues, shorthand, identity</em>.</li></ul><h3>Essay Talking Points</h3><p>Strong responses should connect the will’s rules to the novel’s larger ideas about greed, trust, identity, and gamesmanship.</p></div>}
  </section>;
}

const chapter9Vocabulary = [
  ["anonymous", "having an unknown or undisclosed identity", "익명의"],
  ["coax", "to gently persuade someone to do something", "달래어 설득하다"],
  ["manipulate", "to influence someone cleverly or unfairly", "조종하다"],
  ["relinquish", "to give up possession or control of something", "포기하다, 넘겨주다"],
  ["solicit", "to ask for or try to obtain something", "요청하다, 구하다"],
  ["speculate", "to form a theory without firm evidence", "추측하다"],
  ["incentive", "something that motivates a person to act", "동기, 유인책"],
  ["deception", "the act of making someone believe something untrue", "속임, 기만"],
  ["conspicuous", "easy to notice or attracting attention", "눈에 띄는"],
  ["litigation", "the process of resolving a dispute in court", "소송"],
];

const chapter9Quiz = [
  { q: "Where do the tenants begin posting messages to one another?", a: ["On the elevator wall", "Inside the game room", "At the coffee-shop counter", "On Judge Ford’s door", "In the newspaper"] },
  { q: "What missing item does Sydelle ask to have returned?", a: ["Her crutch", "Her shorthand notebook", "Her purple dress", "Her clue envelope", "Her apartment key"] },
  { q: "Who invites the heirs to a party?", a: ["Judge Ford", "Grace Wexler", "Flora Baumbach", "Sydelle Pulaski", "Turtle Wexler"] },
  { q: "What have Turtle and Flora just finished arranging?", a: ["A meeting with the lawyer", "A search of the mansion", "Their stock-market order", "A new chess game", "A dinner at Hoo’s restaurant"] },
  { q: "How does Grace behave toward Turtle when she wants information?", a: ["She treats Turtle with unusual kindness.", "She threatens to take away Turtle’s money.", "She asks Judge Ford to question Turtle.", "She ignores Turtle completely.", "She offers Turtle a new bicycle."] },
  { q: "Why is Grace suddenly interested in Turtle?", a: ["She wants Turtle to attend the party.", "She wants Turtle to reveal her team’s clues.", "She wants Turtle to apologize to Angela.", "She wants help finding Sydelle’s notebook.", "She wants advice about the stock market."] },
  { q: "How does Turtle respond to Grace’s attempt?", a: ["She gives Grace one clue.", "She invents a false clue.", "She refuses to share her clues.", "She asks Flora for permission.", "She leaves the game."] },
  { q: "What do Angela and Sydelle plan to do at Judge Ford’s party?", a: ["Question every guest separately", "Hide their clues in the kitchen", "Watch the chessboard all evening", "Dress alike", "Pretend that the notebook has returned"] },
  { q: "Why do Angela and Sydelle plan to look alike?", a: ["To embarrass Grace", "To test their theory about twins", "To confuse the newspaperman", "To imitate Violet Westing", "To avoid answering questions"] },
  { q: "What past conflict does Judge Ford learn about Mr. Hoo and Sam Westing?", a: ["They competed in a chess tournament.", "Westing fired Hoo from the paper mill.", "Hoo accused Westing of stealing a restaurant recipe.", "They argued about Sunset Towers.", "Hoo sued Westing over a disposable-diaper invention."] },
];

function Chapter9Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch9 ", "");
  return (
    <section className="full-material" id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 9 · LOST AND FOUND</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Vocabulary List" && <><div className="vocab-table" role="table" aria-label="Chapter 9 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter9Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
      {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>{chapter9Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter9Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How does Grace try to <strong>manipulate</strong> Turtle, and why does Turtle refuse to <strong>relinquish</strong> her clues?</p><div className="writing-lines long-answer" /></section></div>}
      {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter9Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
      {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 9.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>How does the elevator wall change communication among the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Why does Grace’s sudden kindness fail to persuade Turtle?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the lawsuit between Mr. Hoo and Westing reveal about Hoo’s possible motive?</h3><div className="writing-lines" /></li></ol></>}
      {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the elevator wall become a symbol of both communication and secrecy?</li><li>Analyze Grace’s attempt to obtain Turtle’s clues.</li><li>How does Turtle show independence and strategic thinking?</li><li>Why does the chapter reveal Mr. Hoo’s lawsuit at this point in the story?</li><li>How does the twins theory build suspense before Judge Ford’s party?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Is it ever acceptable to use kindness mainly to get information?</li><li>Would sharing clues make the game fairer or more dangerous?</li></ol></div></div><div className="writing-lines long" /></>}
      {section === "Teacher Materials" && <div className="teacher-key"><h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the definitions or accurate Korean meanings from the Chapter 9 vocabulary list.</p><p><strong>Part C sample:</strong> Grace treats Turtle with unusual tenderness because she wants Turtle’s clues. Turtle recognizes that the kindness is not sincere and refuses to give up her team’s information.</p><h3>Quiz Answer Key</h3><div className="answer-strip">{["1. A", "2. B", "3. A", "4. C", "5. A", "6. B", "7. C", "8. D", "9. B", "10. E"].map((answer) => <b key={answer}>{answer}</b>)}</div><h3>Short-Answer Sample Answers</h3><ol><li>The elevator wall becomes a public message board. It helps the heirs communicate, but anonymous notes also allow secrecy and increase suspicion.</li><li>Grace’s kindness fails because Turtle understands that her mother wants the clues, not a closer relationship. Turtle protects both her information and her independence.</li><li>Mr. Hoo sued Westing because he believed Westing stole his disposable-diaper invention. This history gives Hoo a possible motive for anger or revenge.</li></ol><h3>Teaching Notes</h3><ul><li>Focus: sincere versus manipulative behavior, public messages versus hidden identities, and the development of possible motives.</li><li>Ask students to identify what each character wants before judging the character’s actions.</li><li>Simpler version word bank: <em>notebook, elevator, clues, kindness, lawsuit</em>.</li></ul><h3>Essay Talking Points</h3><p>Strong responses should connect specific Chapter 9 actions to the larger themes of trust, competition, identity, and manipulation.</p></div>}
    </section>
  );
}

type SiteFocus = "literature" | "vocabulary" | "speaking" | "writing";

const SITE_FOCUS: SiteFocus = "speaking";

const siteConfigs = {
  literature: {
    title: "Literature Learning Studio",
    mark: "L",
    eyebrow: "Literature teaching materials",
    heading: "Read deeply,\nteach clearly.",
    intro: "The Westing Game vocabulary, quizzes, short-answer practice, essays, and teacher materials—organized by chapter.",
    footer: "Vocabulary · Quiz · Short Answer · Essay · Teacher Materials",
    catalog: "Literature" as Catalog,
    types: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
    matches: (resource: Resource) => resource.catalog === "Literature",
  },
  vocabulary: {
    title: "TOEFL Vocabulary Studio",
    mark: "V",
    eyebrow: "TOEFL vocabulary materials",
    heading: "Learn words,\nprint with ease.",
    intro: "Vocabulary lists, two-part student tests, cumulative review sets, and teacher answer keys from the original studio.",
    footer: "Vocabulary Lists · Student Tests · Review Tests · Answer Keys",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Vocabulary",
  },
  speaking: {
    title: "TOEFL Speaking Studio",
    mark: "S",
    eyebrow: "TOEFL speaking materials",
    heading: "Plan clearly,\nspeak confidently.",
    intro: "Interview, preference, and abstract-question lessons with separate printable student sheets and teacher resources.",
    footer: "Student Sheets · Teacher Resources · Model Answers · Useful Clues",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Speaking",
  },
  writing: {
    title: "TOEFL Writing Studio",
    mark: "W",
    eyebrow: "TOEFL writing materials",
    heading: "Build ideas,\nwrite effectively.",
    intro: "Academic Discussion and Email Writing lessons with copy-friendly student pages, models, clues, and teacher materials.",
    footer: "Discussion Writing · Email Writing · Student Pages · Teacher Pages",
    catalog: "TOEFL" as Catalog,
    types: ["All", "Discussion Writing", "Email Writing"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && (resource.subcategory === "Discussion Writing" || resource.subcategory === "Email Writing"),
  },
} as const;

export default function Home() {
  const config = siteConfigs[SITE_FOCUS];
  const siteResources = useMemo(() => resources.filter(config.matches), [config]);
  const hasAutoPrintedRef = useRef(false);
  const [subcategory, setSubcategory] = useState("All");
  const [level, setLevel] = useState("All levels");
  const [query, setQuery] = useState("");
  const [selectedResource, setSelectedResource] = useState<Resource>(siteResources[0]);

  const visibleResources = useMemo(() => siteResources.filter((resource) => {
    const matchesType = subcategory === "All" || resource.subcategory === subcategory;
    const matchesLevel = level === "All levels" || resource.level === level;
    const text = `${resource.title} ${resource.detail} ${resource.subcategory}`.toLowerCase();
    return matchesType && matchesLevel && text.includes(query.toLowerCase());
  }), [siteResources, subcategory, level, query]);

  const previewResource = visibleResources.includes(selectedResource) ? selectedResource : visibleResources[0] ?? selectedResource;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const material = params.get("material");
    const materialKeys: Record<string, string> = {
      "lesson-16": "TOEFL Speaking Lesson 16",
      "lesson-15": "TOEFL Speaking Lesson 15",
      "lesson-14": "TOEFL Speaking Lesson 14",
      "lesson-13": "TOEFL Speaking Lesson 13",
      "template-3-lesson-3": "TOEFL Speaking Template 3 Lesson 3",
      "template-3-pre-lesson": "TOEFL Speaking Template 3 Pre-Lesson",
      "template-3-lesson-2": "TOEFL Speaking Template 3 Lesson 2",
      "template-3-lesson-1": "TOEFL Speaking Template 3 Lesson 1",
      "agreement-1": "TOEFL Writing Agreement 1",
      incorporating: "TOEFL Writing Incorporating",
      "incorporating-lesson-1": "TOEFL Writing Incorporating Lesson 1",
      "incorporating-lesson-2": "TOEFL Writing Incorporating Lesson 2",
      "incorporating-lesson-3": "TOEFL Writing Incorporating Lesson 3",
      "university-spending": "TOEFL Writing University Spending",
      "animals-in-zoos": "TOEFL Writing Animals in Zoos",
      "email-writing-lesson-1": "TOEFL Email Writing Lesson 1",
      "recommendation-lesson-1": "TOEFL Recommendation Lesson 1",
      "recommendation-lesson-2": "TOEFL Recommendation Lesson 2",
    };
    const contentKey = params.get("resource") ?? (material ? materialKeys[material] : undefined);
    if (!contentKey) return;
    const lesson = siteResources.find((resource) => resource.contentKey === contentKey);
    if (!lesson) return;
    const timer = window.setTimeout(() => {
      setSubcategory(lesson.subcategory);
      setLevel(lesson.level ?? "All levels");
      setQuery("");
      setSelectedResource(lesson);
      window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ block: "start" }), 0);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [siteResources]);

  useEffect(() => {
    const printRequest = readPrintRequest(window.location.search);
    if (printRequest === null || window.self !== window.top || hasAutoPrintedRef.current) return;

    hasAutoPrintedRef.current = true;
    preparePrintPage(printRequest);
    const timer = window.setTimeout(() => {
      window.focus();
      window.print();
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const chooseSubcategory = (nextSubcategory: string) => {
    setSubcategory(nextSubcategory);
    setLevel("All levels");
  };

  const openResource = (resource: Resource) => {
    setSelectedResource(resource);
    if (resource.contentKey === "TOEFL Speaking Lesson 16") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=lesson-16#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Lesson 15") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=lesson-15#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Lesson 14") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=lesson-14#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Lesson 13") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=lesson-13#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Template 3 Pre-Lesson") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-3-pre-lesson#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Template 3 Lesson 3") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-3-lesson-3#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Template 3 Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-3-lesson-2#selected-material`);
    } else if (resource.contentKey === "TOEFL Speaking Template 3 Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-3-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Agreement 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=agreement-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-2#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 3") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-3#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing University Spending") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=university-spending#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Animals in Zoos") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=animals-in-zoos#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-2#selected-material`);
    }
    window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  return (
    <main data-selected-resource={previewResource.contentKey ?? previewResource.title}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${config.title} home`}><span className="brand-mark">{config.mark}</span><span>{config.title}</span></a>
        <nav aria-label="Main navigation"><a href="#library">Materials</a></nav>
        <a className="header-action" href="https://english-learning-studio.toefl-lab.chatgpt.site" aria-label="Return to English Learning Studio home">← Studio Home</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>{config.heading.split("\n")[0]}<br /><em>{config.heading.split("\n")[1]}</em></h1>
          <div className="hero-actions"><a className="button primary" href="#library">Choose a lesson <span>→</span></a></div>
        </div>
        <div className="hero-board" aria-hidden="true">
          <div className="book-cover"><strong>{config.mark}<br />CLASS<br />STUDIO</strong></div>
        </div>
      </section>

      <section className="library-section" id="library">
        <div className="library-heading"><div><h2>Choose materials</h2></div><label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search materials" aria-label="Search materials" /></label></div>
        <div className="level-row" role="group" aria-label="Choose material type">
          <span>MATERIAL TYPE</span>
          {config.types.map((item) => <button key={item} className={subcategory === item ? "active" : ""} onClick={() => chooseSubcategory(item)}>{item}</button>)}
        </div>
        {config.catalog === "TOEFL" && (
          <div className="level-row student-level-row" role="group" aria-label="Choose TOEFL student level">
            <span>LEVEL</span>
            {["All levels", "Basic", "Intermediate", "Upper Intermediate", "Advanced"].filter((item) => item === "All levels" || siteResources.some((resource) => resource.level === item)).map((item) => <button key={item} className={level === item ? "active" : ""} onClick={() => setLevel(item)}>{item}</button>)}
          </div>
        )}
        <div className="resource-grid">
          {visibleResources.map((resource) => (
            <button className={`resource-card ${resource.accent}`} key={resource.contentKey ?? resource.title} onClick={() => openResource(resource)} aria-label={`Open ${resource.title}`}>
              <div className="resource-top"><span>{resource.subcategory}</span>{resource.level && <span className="level-badge">{resource.questionType ?? (resource.contentKey === "TOEFL Speaking Environment Combined" ? "Preference" : resource.subcategory === "Speaking" && resource.level === "Upper Intermediate" ? "Abstract" : resource.level)}</span>}<span className="round-arrow">↗</span></div>
              <div><h3>{resource.title}</h3></div>
            </button>
          ))}
          {visibleResources.length === 0 && <p className="empty-state">No materials match your search.</p>}
        </div>
        {visibleResources.length > 0 && (
          <aside className="material-preview" aria-live="polite">
            <div className="preview-main"><h3>{previewResource.title}</h3></div>
          </aside>
        )}
        {visibleResources.length > 0 && previewResource.catalog === "Literature" && (previewResource.contentKey?.startsWith("Ch7 ") ? <Chapter7Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch9 ") ? <Chapter9Material kind={previewResource.contentKey} /> : <LiteratureMaterial kind={previewResource.contentKey ?? previewResource.subcategory} />)}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 1" && <><ToeflDay1Material /><ToeflDay1Test /><ToeflDay1Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 2" && <><AdvancedDayMaterial day={2} /><AdvancedDayTest day={2} /><AdvancedDayAnswers day={2} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 3" && <><AdvancedDayMaterial day={3} /><AdvancedDayTest day={3} /><AdvancedDayAnswers day={3} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 4" && <><AdvancedDayMaterial day={4} /><AdvancedDayTest day={4} /><AdvancedDayAnswers day={4} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 5" && <><ToeflDay5Material /><ToeflDay5Test /><ToeflDay5Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 6" && <><ToeflDay6Material /><ToeflDay6Test /><ToeflDay6Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 7" && <><ToeflDay7Material /><ToeflDay7Test /><ToeflDay7Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 8" && <><ToeflDay8Material /><ToeflDay8Test /><ToeflDay8Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 9" && <><ToeflDay9Material /><ToeflDay9Test /><ToeflDay9Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 10" && <><ToeflDay10Material /><ToeflDay10Test /><ToeflDay10Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 11" && <><ToeflDay11Material /><ToeflDay11Test /><ToeflDay11Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 1-3" && <ReviewTestMaterial range="1-3" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 4-6" && <ReviewTestMaterial range="4-6" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 7-10" && <ReviewTestMaterial range="7-10" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Environment Combined" && <><EnvironmentSpeakingMaterial teacher={false} /><EnvironmentSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Learning Languages Combined" && <><LanguageLearningSpeakingMaterial teacher={false} /><LanguageLearningSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Technology Combined" && <><TechnologySpeakingMaterial teacher={false} /><TechnologySpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Multiculturalism Combined" && <><MulticulturalismSpeakingMaterial teacher={false} /><MulticulturalismSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Preference Questions" && <><PreferenceSpeakingMaterial /><PreferenceSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Upper Intermediate Abstract Lesson 1" && <><UpperIntermediateAbstractSpeakingMaterial /><UpperIntermediateAbstractSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Upper Intermediate Abstract Lesson 2" && <><UpperIntermediateAbstractSpeakingLesson2Material /><UpperIntermediateAbstractSpeakingLesson2TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 1 Lesson 3" && <><Template1SpeakingLesson3Material /><Template1SpeakingLesson3TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 1 Lesson 4" && <><Template1SpeakingLesson4Material /><Template1SpeakingLesson4TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 2 Lesson 1" && <><Template2SpeakingLesson1Material /><Template2SpeakingLesson1TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 2 Lesson 2" && <><Template2SpeakingLesson2Material /><Template2SpeakingLesson2TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 2 Lesson 3" && <><Template2SpeakingLesson3Material /><Template2SpeakingLesson3TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 2 Lesson 4" && <><Template2SpeakingLesson4Material /><Template2SpeakingLesson4TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 3 Pre-Lesson" && <LessonNineMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 3 Lesson 1" && <Template3SpeakingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 3 Lesson 2" && <Template3SpeakingLesson2Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Template 3 Lesson 3" && <Template3SpeakingLesson3Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Lesson 13" && <SpeakingLesson13Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Lesson 14" && <LessonFourteenMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Lesson 15" && <LessonFifteenMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Lesson 16" && <LessonSixteenMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Upper Intermediate Abstract Lesson 3" && <><UpperIntermediateAbstractSpeakingLesson3Material /><UpperIntermediateAbstractSpeakingLesson3TeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Agreement 1" && <AgreementLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating" && <IncorporatingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 1" && <IncorporatingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 2" && <IncorporatingLesson2Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 3" && <IncorporatingLesson3Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing University Spending" && <UniversitySpendingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Animals in Zoos" && <AnimalsInZoosWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 1" && <EmailWritingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 1" && <RecommendationLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 2" && <RecommendationLesson2Material />}
      </section>

    </main>
  );
}
