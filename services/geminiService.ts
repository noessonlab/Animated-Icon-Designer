
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedIcon } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    svg: {
      type: Type.STRING,
      description: "The full SVG code for the icon. It should follow modern design principles, use a low-saturation color palette with subtle gradients by default, and use specific hex color codes. Add a class 'animated-icon' to the root <svg> element. The SVG viewbox should be '0 0 24 24'.",
    },
    css: {
      type: Type.STRING,
      description: "The full CSS for the animation. The keyframes must define a smooth, fluid morphing animation where the icon's shapes transform. The animation should target the '.animated-icon' class or its children, loop infinitely, and have a duration of about 1.5s.",
    },
    animationName: {
      type: Type.STRING,
      description: "The name of the CSS animation defined in the keyframes (e.g., 'spin', 'pulse'). This must match the animation-name property in the CSS.",
    },
    frames: {
      type: Type.ARRAY,
      description: "An array of 8 to 16 static SVG strings. Each string is a snapshot of the icon at a different key stage of its animation. These SVGs must be static and not contain any CSS animations themselves.",
      items: {
        type: Type.STRING,
      }
    }
  },
  required: ["svg", "css", "animationName", "frames"],
};

export const generateAnimatedIcon = async (iconDesc: string, animDesc: string): Promise<GeneratedIcon> => {
  const prompt = `
    Design an animated SVG icon based on the user's request.

    Icon Description: ${iconDesc}
    Animation Description: ${animDesc}

    **Design & Animation Style Guidelines:**
    - **Color Palette:** Employ a modern, low-saturation color palette by default. Use subtle gradients where appropriate to create depth and a blended, harmonious look. The saturation and color choice should ultimately match the user's description. Always use specific hex color codes for fills and strokes. Do not use 'currentColor'.
    - **Animation Feel:** The animation's core principle MUST be dynamic morphing. Basic shapes and paths within the icon should fluidly transform from one state to another. Avoid simple fade-in/out effects. Use 'ease-in-out' timing functions to ensure the motion is smooth and natural. The animation duration should be around 1.5 seconds.
    - **SVG Structure:** The SVG must be a single, self-contained element, visually appealing, clean, and with the root <svg> element having the class "animated-icon".

    **Output Requirements:**
    1.  **SVG Code:** The full SVG code for the animated icon.
    2.  **CSS Code:** The corresponding CSS with @keyframes. The CSS must target the ".animated-icon" class (or its children) and loop infinitely.
    3.  **Animation Name:** The name of the CSS animation.
    4.  **Frames:** An array of 8 to 16 static SVG strings, each being a snapshot of the icon at a key moment in the animation cycle. These frame SVGs must not contain any animation CSS.

    Return the result as a single JSON object matching the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson: GeneratedIcon = JSON.parse(jsonString);

    if (!parsedJson.svg || !parsedJson.css || !parsedJson.animationName || !parsedJson.frames || !Array.isArray(parsedJson.frames) || parsedJson.frames.length < 8) {
        throw new Error("Invalid JSON structure from API. The model didn't return enough animation frames.");
    }
    
    return parsedJson;
  } catch (error) {
    console.error("Error generating animated icon:", error);
    if (error instanceof Error && error.message.startsWith("Invalid JSON structure")) {
      throw error;
    }
    throw new Error("Failed to generate icon. The AI model may be busy or the request could not be completed. Please try again.");
  }
};
