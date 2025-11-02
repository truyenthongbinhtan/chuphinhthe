
import { GoogleGenAI, Modality } from "@google/genai";
import type { CustomizationState } from '../types';

const PROMPT_MAP = {
    gender: {
        female: "a female",
        male: "a male"
    },
    expression: {
        smiling: "a gentle, professional smile",
        serious: "a serious, neutral expression",
    },
    outfit: {
        'shirt': "a formal collared shirt",
        'white-shirt': "a formal white collared shirt",
        'shirt-with-cavat': "a formal white collared shirt with a dark tie",
        'polo-shirt': "a polo shirt",
        'stylish-shirt': "a stylish shirt",
        't-shirt': "a plain t-shirt",
        'vest-suit': "a professional suit and tie",
        'office-wear': "professional office attire",
        'towel': "a red scarf (like a pioneer scarf)",
        'ao-dai': "a traditional Vietnamese Ao Dai",
        'patterned-ao-dai': "a traditional Vietnamese Ao Dai with colors and patterns",
    },
    accessories: {
        'add-hairclip': "Add a simple hairclip or headband.",
        'add-glasses': "Add professional-looking glasses.",
        'remove-glasses': "Remove any glasses.",
        'add-necklace': "Add a subtle, simple necklace.",
        'add-earrings': "Add small, simple earrings.",
    },
    hairstyle: {
        neat: "a neat and tidy hairstyle",
        'short-hair': "short hair",
        'long-hair': "long hair",
        'tied-back': "hair tied back neatly",
        'stylish': "a modern, stylish haircut",
    },
    background: {
        blue: "a solid light blue background",
        white: "a solid white background",
        gray: "a solid light gray background",
    },
    beautify: {
        'remove-acne': "Remove acne, pimples, and blemishes.",
        'smoothen-skin': "Make the skin look smooth and clear.",
        'brighten-skin': "Slightly brighten the skin tone for a healthy look.",
        'remove-dark-circles': "Remove dark circles under the eyes.",
    }
};


export const generateIdPhoto = async (
  base64Image: string,
  mimeType: string,
  options: CustomizationState
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API key is not configured.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const beautifyPrompts = Object.entries(options.beautify)
        .filter(([, value]) => value)
        .map(([key]) => PROMPT_MAP.beautify[key as keyof typeof PROMPT_MAP.beautify])
        .join(" ");

    let prompt = `Generate a professional ID photo of ${PROMPT_MAP.gender[options.gender as keyof typeof PROMPT_MAP.gender]} based on the provided image. The final image should be high-resolution and well-lit. Apply the following changes:
- Background: ${PROMPT_MAP.background[options.background as keyof typeof PROMPT_MAP.background]}.
- Hairstyle: ${PROMPT_MAP.hairstyle[options.hairstyle as keyof typeof PROMPT_MAP.hairstyle]}.
`;

    if (options.keepFace) {
        prompt += `- IMPORTANT: Keep the facial features, structure, and expression exactly the same as the original photo. Do not alter the face.\n`;
    } else if (options.expression !== 'original') {
        prompt += `- Expression: Change the expression to ${PROMPT_MAP.expression[options.expression as keyof typeof PROMPT_MAP.expression]}.\n`;
    }

    if (options.cropToStandard) {
        prompt += `- Cropping: Crop the image to a standard ID photo format (head and shoulders visible, centered).\n`;
    }
    
    if (options.outfit !== 'original-outfit' && options.outfit !== 'reference-photo') {
        prompt += `- Outfit: Change the outfit to ${PROMPT_MAP.outfit[options.outfit as keyof typeof PROMPT_MAP.outfit]}.\n`;
    }

    if (options.accessories !== 'original-accessories') {
        prompt += `- Accessories: ${PROMPT_MAP.accessories[options.accessories as keyof typeof PROMPT_MAP.accessories]}\n`;
    }

    if (beautifyPrompts) {
        prompt += `- Beautification: ${beautifyPrompts}\n`;
    }
    
    prompt += `- Ensure the person is centered and facing forward. The final photo size should be suitable for a ${options.printSize} cm print.`;


    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64Image,
                        mimeType: mimeType,
                    },
                },
                {
                    text: prompt,
                },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }

    throw new Error("No image was generated.");
};