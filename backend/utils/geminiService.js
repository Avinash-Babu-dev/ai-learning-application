import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'
dotenv.config();

const ai = new GoogleGenAI({apiKey : process.env.GEMINI_API_KEY});

if(!process.env.GEMINI_API_KEY){
    console.error('FATAL ERROR: GEMINI_API_KEY is not set in the environment variables.');
    process.exit(1);
}

/**
 * Generate flashcards from text
 */
export const generateFlashcards = async(text, count=10) => {
    const prompt = ` Generate exactly ${count} educational flashcards from the following text.
    Format each flashcard as:
    Q: [Clear, specific question]
    A: [Concise, accurate answer]
    D: [Difficulty level: easy, medium, or hard]
    Separate each flashcard with "---"
    Text:
    ${text.substring(0,15000)}`;
    try{
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });

        const generateText = response.text;
        // Parse the response
        const flashcards=[];
        const cards = generateText.split('---').filter(c => c.trim());
        for(const card of cards) {
            const lines = card.trim().split('\n');
            let question='', answer='', difficulty='medium';
            for(const line of lines){
                if(line.startsWith('Q:')){
                    question=line.substring(2).trim();
                } else if(line.startsWith('A:')){
                    answer=line.substring(2).trim();
                } else if(line.startsWith('D:')){
                    const diff = line.substring(2).trim().toLowerCase();
                    if(['easy','medium','hard'].includes(diff)) {
                        difficulty = diff;
                    }
                }
            }
            if(question && answer){
                flashcards.push({ question,answer,difficulty});
            }
        }
        return flashcards.slice(0, count);
    } catch(error){
        console.error('❌ Gemini API error:',error);
        
        // Handle specific API errors
        if (error.message?.includes('quota') || error.message?.includes('RESOURCE_EXHAUSTED')) {
            throw new Error('API quota exceeded. Please try again later or contact support.');
        }
        if (error.message?.includes('API key')) {
            throw new Error('API authentication failed. Please check your configuration.');
        }
        if (error.message?.includes('timeout')) {
            throw new Error('Request timed out. Please try again with a smaller document.');
        }
        
        throw new Error('Failed to generate flashcards. Please try again.');
    }
};

/**
 * Generate quiz questions
 * FIXED: outer loop was using `lines` (undefined) instead of `questionBlocks`
 * FIXED: options regex was `^0\d:` instead of `^Q\d:`
 */
export const generateQuiz = async(text, numQuestions=5) => {
    const prompt = `Generate exactly ${numQuestions} multiple choice questions from the following text.
    Format each question as:
    Q: [Question]
    Q1: [Option 1]
    Q2: [Option 2]
    Q3: [Option 3]
    Q4: [Option 4]
    C: [Correct option - exactly as written above]
    E: [Brief explanation]
    D: [Difficulty: easy, medium, or hard]
    Separate questions with "---"
    Text:
    ${text.substring(0,15000)}`;
    try{
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });
        const generateText = response.text;
        const questions = [];
        const questionBlocks = generateText.split('---').filter(q => q.trim());
        // FIXED: iterate over questionBlocks (was incorrectly `for(const line of lines)`)
        for(const block of questionBlocks){
            const lines = block.trim().split('\n');
            let question='', options=[], correctAnswer='', explanation='', difficulty='medium';
            for(const line of lines){
                const trimmed = line.trim();
                if(trimmed.startsWith('Q:') && !trimmed.match(/^Q\d:/)){
                    question = trimmed.substring(2).trim();
                // FIXED: regex was `^0\d:` - options are labeled Q1:/Q2:/Q3:/Q4:
                } else if(trimmed.match(/^Q[1-4]:/)){
                    options.push(trimmed.substring(3).trim());
                } else if(trimmed.startsWith('C:')){
                    correctAnswer = trimmed.substring(2).trim();
                } else if(trimmed.startsWith('E:')){
                    explanation = trimmed.substring(2).trim();
                } else if(trimmed.startsWith('D:')){
                    const diff = trimmed.substring(2).trim().toLowerCase();
                    if(['easy','medium','hard'].includes(diff)){
                        difficulty = diff;
                    }
                }
            }
            if(question && options.length >= 2 && correctAnswer){
                questions.push({ question, options, correctAnswer, explanation, difficulty});
            }
        }
        return questions.slice(0, numQuestions);
    } catch(error){
        console.error('❌ Gemini API error:',error);
        
        // Handle specific API errors
        if (error.message?.includes('quota') || error.message?.includes('RESOURCE_EXHAUSTED')) {
            throw new Error('API quota exceeded. Please try again later or contact support.');
        }
        if (error.message?.includes('API key')) {
            throw new Error('API authentication failed. Please check your configuration.');
        }
        if (error.message?.includes('timeout')) {
            throw new Error('Request timed out. Please try again with a smaller document.');
        }
        
        throw new Error('Failed to generate quiz. Please try again.');
    }
};

/**
 * Generate document summary
 */
export const generateSummary = async(text) => {
    const prompt = `Provide a concise summary of the following text, highlighting the key concepts, main ideas, and important points.
    Keep the summary clear and structured.
    
    Text:
    ${text.substring(0,20000)}`;

    try{
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });
        const generateText = response.text;
        return generateText;
    } catch(error){
        console.error('❌ Gemini API error:',error);
        
        // Handle specific API errors
        if (error.message?.includes('quota') || error.message?.includes('RESOURCE_EXHAUSTED')) {
            throw new Error('API quota exceeded. Please try again later or contact support.');
        }
        if (error.message?.includes('API key')) {
            throw new Error('API authentication failed. Please check your configuration.');
        }
        if (error.message?.includes('timeout')) {
            throw new Error('Request timed out. Please try again with a smaller document.');
        }
        
        throw new Error('Failed to generate summary. Please try again.');
    }
};

/**
 * Chat with document context
 */
export const chatWithContext = async(question, chunks) => {
    const context = chunks.map((c,i) => `[Chunk ${i+1}]\n${c.content}`).join('\n\n');
    const prompt = ` Based on the following context from a document, analyze the context and answer the user's question.
    If the answer is not in the context, say so politely.
    Context:
    ${context}
    Question: ${question}
    Answer: `;
    try{
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });
        const generateText = response.text;
        return generateText;
    } catch(error){
        console.error('❌ Gemini API error:',error);
        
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
        
        throw new Error('Failed to process chat request. Please try again.');
    }
};

/**
 * Explain a specific concept
 */
export const explainConcept = async(concept, context) => {
    const prompt = `Explain the concept of "${concept}" based on the following context.
    Include examples if relevant.
    Context:
    ${context.substring(0,10000)}`;
    try{
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });
        const generateText = response.text;
        return generateText;
    }catch(error){
        console.error('❌ Gemini API error:',error);
        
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
        
        throw new Error('Failed to explain concept. Please try again.');
    }
};