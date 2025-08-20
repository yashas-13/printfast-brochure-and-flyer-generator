import { GoogleGenAI, Type } from "@google/genai";
import { MultiPageBrochureContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const multiPageBrochureSchema = {
    type: Type.OBJECT,
    properties: {
        coverPage: {
            type: Type.OBJECT,
            description: "Content for the cover page (Page 1).",
            properties: {
                headline: { type: Type.STRING, description: "A short, catchy headline for the cover page (5-10 words)." },
                tagline: { type: Type.STRING, description: "A brief, descriptive tagline for the cover page (10-15 words)." },
                imagePrompt: { type: Type.STRING, description: "A detailed, descriptive prompt for an AI image generator for a stunning, high-quality, photorealistic cover image. Example: 'A vibrant abstract geometric pattern representing business growth and innovation.'" }
            },
            required: ["headline", "tagline", "imagePrompt"]
        },
        tableOfContents: {
            type: Type.ARRAY,
            description: "A list of section titles for the Table of Contents page.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "The title of a main section of the brochure." }
                }
            }
        },
        sections: {
            type: Type.ARRAY,
            description: "An array of content sections. Each section will have a title (which appears on a divider page) and one or more content pages within it.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "The title for this section, which should match an entry in the table of contents." },
                    pages: {
                        type: Type.ARRAY,
                        description: "An array of 1 to 3 content pages for this section.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: { type: Type.STRING, description: "A clear and concise title for this page (e.g., 'About Our Company', 'Our Core Services')." },
                                paragraph: { type: Type.STRING, description: "A detailed paragraph of text for this page (80-100 words). Use newline characters (\\n) for paragraph breaks if needed." },
                                bulletPoints: { type: Type.ARRAY, description: "An array of 3 to 4 short, impactful bullet points (5-10 words each).", items: { type: Type.STRING }},
                                callout: { type: Type.STRING, description: "A short, attention-grabbing callout text, like a 'Key Feature' or 'Did You Know?' (10-20 words)." },
                                imagePrompt: { type: Type.STRING, description: "A detailed prompt for a relevant, high-quality image for this page. Occasionally, request a simple infographic or stylized diagram if relevant to the content. Example: 'A diverse team of professionals collaborating in a modern, sunlit office.'" }
                            },
                             required: ["title", "paragraph", "bulletPoints", "callout", "imagePrompt"]
                        }
                    }
                },
                required: ["title", "pages"]
            }
        },
        contactInfo: {
            type: Type.OBJECT,
            description: "Contact information for the back page.",
            properties: {
                companyName: { type: Type.STRING, description: "The name of the company or business." },
                phone: { type: Type.STRING, description: "Contact phone number." },
                email: { type: Type.STRING, description: "Contact email address." },
                website: { type: Type.STRING, description: "Company website URL." },
                address: { type: Type.STRING, description: "Full physical business address." }
            },
            required: ["companyName", "phone", "email", "website", "address"]
        }
    },
    required: ["coverPage", "tableOfContents", "sections", "contactInfo"]
};


export const generateBrochureContent = async (prompt: string, approxPages: number): Promise<MultiPageBrochureContent> => {
  
  const systemInstruction = `You are an expert-level creative director and publication editor at a top-tier marketing agency. Your specialty is creating compelling, visually stunning, and highly persuasive business brochures that read like high-end magazines. You think strategically about the target audience, brand voice, and creating a cohesive narrative flow from start to finish.`;

  const creativePrompt = `
    **Creative Brief:**
    - **Client Request:** "${prompt}"
    - **Project:** A professional business brochure of approximately ${approxPages} pages. This is a guideline; the final page count will be determined by the content structure you create.

    **Your Task as Creative Director & Editor:**
    Structure and write the entire content for this brochure, thinking like you're designing a small magazine.

    1.  **Outline the Narrative:**
        -   First, devise a logical flow for the brochure. What are the 4 to 6 key sections needed to tell the story? (e.g., Introduction, Our Services, The Process, Why Us?, Case Study, Contact).
        -   Create a **Table of Contents** based on these sections.

    2.  **Develop Each Section:**
        -   For each section title from your Table of Contents, create a "section" object.
        -   Within each section, create 1 to 3 detailed **content pages**.
        -   For each content page, you must write compelling, benefit-driven copy.
        -   The 'paragraph' should be persuasive and engaging.
        -   The 'bulletPoints' should be punchy and highlight key features.
        -   The 'callout' should be a powerful stat, a key benefit, or a thought-provoking question.

    3.  **Provide Art Direction for Imagery:**
        -   For every page requiring an image (cover and all content pages), write a detailed and evocative 'imagePrompt'. Think like an art director.
        -   Describe the mood, lighting, composition, and style.
        -   **Strong Example:** 'A focused female entrepreneur in a chic, minimalist co-working space, bathed in warm morning light. The shot is a medium close-up, with a shallow depth of field, highlighting her determined expression. The mood is aspirational and modern.'
        -   Vary the imagery. Include concepts, metaphors, product shots, and lifestyle images where appropriate.

    4.  **Finalize:**
        -   Create a powerful cover page headline and tagline.
        -   Provide complete contact information for the back page.

    **Execution:**
    Populate the provided JSON schema with the high-quality, structured content you've developed. The final output must be a complete, well-organized narrative ready for a designer to lay out. Ensure the number of 'sections' matches the number of 'tableOfContents' items.
  `;


  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: creativePrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: multiPageBrochureSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedContent = JSON.parse(jsonText);
    
    if (!parsedContent.sections || parsedContent.sections.length === 0) {
      throw new Error(`AI did not generate any content sections. Please try a more detailed prompt.`);
    }
    if (!parsedContent.tableOfContents || parsedContent.tableOfContents.length !== parsedContent.sections.length) {
        throw new Error(`AI generated a mismatch between table of contents and content sections.`);
    }

    return parsedContent as MultiPageBrochureContent;
  } catch (error) {
    console.error("Error generating brochure content:", error);
    throw new Error("Failed to generate brochure content from AI. Please check your prompt and try again.");
  }
};


export const generateBrochureImages = async (imagePrompts: string[]): Promise<string[]> => {
  if (imagePrompts.length === 0) {
    return [];
  }

  const imagePromises = imagePrompts.map(prompt => 
    ai.models.generateImages({
      model: 'imagen-3.0-generate-002',
      prompt: `${prompt}, business brochure style, professional photography, high detail, vibrant colors, clean composition`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '4:3',
      },
    }).then(response => {
      if (response.generatedImages && response.generatedImages.length > 0) {
        return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
      }
      throw new Error(`Image generation failed for prompt: ${prompt}`);
    })
  );

  try {
    const base64Images = await Promise.all(imagePromises);
    return base64Images;
  } catch (error) {
    console.error("Error generating brochure images:", error);
    throw new Error("Failed to generate one or more brochure images. Please try again.");
  }
};