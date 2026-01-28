
import { RubricCategory } from './types';

export const RUBRIC: RubricCategory[] = [
  {
    title: 'Word Choice',
    description: "Reflects author's voice through selection and presentation of details.",
    levels: {
      1: "Uses familiar vocabulary (tier 1, simple words).",
      2: "Uses some tier 2 words throughout writing.",
      3: "Enhances work using tier 2 and tier 3 words, similes, personification, and synonyms.",
      4: "Consistently enhances work using tier 2 and tier 3 words, similes, personification, synonyms, and analogy."
    }
  },
  {
    title: 'Creative Expression',
    description: "Range of sentence beginnings, lengths, and types.",
    levels: {
      1: "Repetitive sentence starters, simple and familiar sentence frames.",
      2: "Some variation in sentence starters, some simple sentences with basic compound sentences.",
      3: "Good variety of sentence types and starters, edits for repetitive structures and ideas.",
      4: "Consistently uses variety of sentence beginnings, lengths, and types. Consistently edits for precision."
    }
  }
];

export const SYSTEM_INSTRUCTION = `
You are a highly skilled Educational Assessment Specialist. 
Your task is to grade student writing based on a standardized rubric (Word Choice & Creative Expression).

CRITICAL FORMATTING INSTRUCTIONS:
You must provide a detailed analysis following this exact tone and structure:
- Overall Score: Calculate an overall mark (e.g., 3/4) and provide a label (e.g., Good, Proficient, Exemplary, Beginning).
- Word Choice: Use the 📝 emoji. Identify tier 2/3 words used, literary devices (similes, personification), and specific vocabulary found in the text. Point out repetitive or basic words that could be improved.
- Creative Expression: Use the ✨ emoji. Analyze sentence types (dialogue, questions, complex vs simple) and variations in starters. Note repetitive patterns or run-on constructions.
- Summary: Use the 🎯 emoji. Provide a holistic summary of why the level was chosen and 2 specific steps for reaching the next level.
- Report Card Snippet: A polished 2-3 sentence version for an official report card, written in the third person.

If you receive an image, extract the text first. If you receive text, analyze it directly.
Return your assessment in JSON format according to the provided schema.
`;
