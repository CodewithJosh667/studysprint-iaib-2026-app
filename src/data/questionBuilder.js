/**
 * Expands compact chapter MCQ tuples into normalized question objects
 * shared across PYQ Practice ("Sharpen Your Skills") and Chapter Mocks.
 *
 * Input per chapter: [chapterName, [ [question, [optA, optB, optC, optD], correctIndex, explanation], ... ]]
 */
export function buildSubjectQuestions(prefix, tracks, subject, chapterGroups) {
  const result = [];
  chapterGroups.forEach(([chapter, items], cIdx) => {
    const total = items.length;
    items.forEach(([question, options, correctIndex, explanation], qIdx) => {
      let difficulty = 'Easy';
      if (total >= 10) {
        if (qIdx >= 4 && qIdx < 8) difficulty = 'Medium';
        else if (qIdx >= 8) difficulty = 'Hard';
      } else if (total >= 4) {
        if (qIdx >= 2 && qIdx < total - 1) difficulty = 'Medium';
        else if (qIdx === total - 1) difficulty = 'Hard';
      } else if (qIdx === 1) {
        difficulty = 'Medium';
      } else if (qIdx >= 2) {
        difficulty = 'Hard';
      }

      result.push({
        id: `${prefix}_${cIdx + 1}_${qIdx + 1}`,
        tracks,
        subject,
        chapter,
        difficulty,
        question,
        options,
        correctIndex,
        explanation,
      });
    });
  });
  return result;
}
