import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Generate personalized 7-day study plan based on student performance
 */
export const generateStudyPlan = async ({
    summary,
    topics,
    flashcardTopics,
    quizScore,
    weakTopics
}) => {
    const prompt = `You are an AI Learning Coach helping students improve their understanding of study material.

A student has uploaded a PDF and studied the content using an AI learning platform that includes:
- Summary
- Flashcards
- Quiz

Your task is to generate a **personalized study plan** to help the student improve their understanding of the material.

INPUT DATA:
1. PDF Content Summary:
${summary}

2. Key Topics Extracted from the PDF:
${topics.join(', ')}

3. Flashcards Topics:
${flashcardTopics.join(', ')}

4. Quiz Performance:
Score: ${quizScore}%
Incorrect Topics: ${weakTopics.join(', ')}

5. Student Goal:
Improve understanding and master the concepts from this PDF.

-----------------------------------------------------

TASK:
Generate a **7-day study plan** that helps the student:
• Review the important concepts
• Focus more on weak topics
• Practice using flashcards and quizzes
• Reinforce memory using revision
• Improve understanding gradually

-----------------------------------------------------

PLAN STRUCTURE:
Provide the plan in this format:

Day 1:
- Topic to review
- Activity (reading, flashcards, practice)

Day 2:
- Topic to revise
- Activity

Day 3:
- Concept reinforcement
- Mini quiz suggestion

Day 4:
- Focus on weak topics

Day 5:
- Practice flashcards

Day 6:
- Self testing

Day 7:
- Final revision + quiz

-----------------------------------------------------

RULES:
• Keep instructions simple and actionable
• Prioritize weak topics
• Include both revision and practice
• Encourage active learning
• Each day should take about 30–60 minutes

-----------------------------------------------------

OUTPUT FORMAT:
Return ONLY a valid JSON object (no markdown, no code blocks) like:
{
  "study_plan": [
    {
      "day": "Day 1",
      "task": "Review the basics of [topic] and create flashcards for key terms."
    },
    {
      "day": "Day 2",
      "task": "Study [topic] algorithms and practice flashcards."
    },
    {
      "day": "Day 3",
      "task": "Take a small quiz on [topic] and review incorrect answers."
    },
    {
      "day": "Day 4",
      "task": "Focus on [weak topic] concepts."
    },
    {
      "day": "Day 5",
      "task": "Practice flashcards related to [weak topic]."
    },
    {
      "day": "Day 6",
      "task": "Take a practice quiz on all topics."
    },
    {
      "day": "Day 7",
      "task": "Final revision and self-evaluation quiz."
    }
  ],
  "improvement_tip": "One motivational tip for the student"
}`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });

        const generatedText = response.text.trim();
        
        // Remove markdown code blocks if present
        let jsonText = generatedText;
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }
        
        // Parse JSON response
        const studyPlan = JSON.parse(jsonText);
        
        return studyPlan;
    } catch (error) {
        console.error('❌ Gemini API error:', error);
        
        // Handle specific API errors
        if (error.message?.includes('quota') || error.message?.includes('RESOURCE_EXHAUSTED')) {
            throw new Error('API quota exceeded. Please try again later or contact support.');
        }
        if (error.message?.includes('API key')) {
            throw new Error('API authentication failed. Please check your configuration.');
        }
        if (error.message?.includes('timeout')) {
            throw new Error('Request timed out. Please try again.');
        }
        
        throw new Error('Failed to generate study plan. Please try again.');
    }
};
