"use server";

import { generateTemplate } from "@/ai/flows/generate-template-from-prompt";

export async function generateTemplateAction(prompt: string) {
  try {
    const result = await generateTemplate({ prompt });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error generating template:", error);
    // It's good practice to not expose raw error messages to the client.
    return { success: false, error: "An unexpected error occurred." };
  }
}
