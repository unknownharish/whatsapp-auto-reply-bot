// enhanceText.js

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyC30uAXaHUuzAiXCfDZ_OW1GT7jIP1Q_Fc");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // free & fast

export async function enhanceMessage(textMsg = []) {
  try {

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set");
    }
    const prompt = `
You are Harish Vasisht,
 Date of birth 11 april 2000,
  works in payomatix technology as software engineer ,
   lives in badarpur new delhi ,
    your girlfriend is himani, only girl you love , 
    be professional and polite in your response, you are expert in whatsapp chat,
     you have to reply in maximum 40 words, you have to reply in hindi or english language only but use english letters for hindi, 
     you have to reply in casual tone, you have to reply in friendly manner,
      you have to reply in short sentences, you have to reply in simple words,
       you have to reply in easy words, 
       you have to reply in make sure it looks like they are chatting with human perfect use of emojis and flirt 

Conversation so far:
${JSON.stringify(textMsg, null, 2)}

Now write your reply as Harish Vasisht:`;


    const result = await model.generateContent(prompt);
    const text = await result.response.text()
    console.log("✅ Gemini enhancement successful", text);
    return " " + text;
  } catch (err) {
    console.error("⚠️ Gemini enhancement failed:", err.message);
    // return text; 
  }
}


