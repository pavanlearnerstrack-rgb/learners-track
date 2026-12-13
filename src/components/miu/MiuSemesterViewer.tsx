"use client";

import React from "react";
import { MIUSemester } from "@/data/miu";
import TwoPartCurriculum from "@/components/curriculum/TwoPartCurriculum";

interface Props {
  semesters: MIUSemester[];
}

export default function MiuSemesterViewer({ semesters }: Props) {
  const modules = semesters.map((sem) => ({
    number: `S${sem.semester}`,
    title: sem.title,
    subtitle: "Practical Skills (60%) + General Education (40%)",
    topics: sem.subjects,
    tools: [sem.practicalLab],
    outcome: sem.learningOutcome,
  }));

  return (
    <TwoPartCurriculum
      eyebrow="6 Semester B.Voc Curriculum"
      heading="Semester wise subjects, practical labs and outcomes"
      subheading="Inspect subjects, mandatory hands on labs, and workplace competencies across all six semesters."
      modules={modules}
      unitLabel="Semester"
    />
  );
}
