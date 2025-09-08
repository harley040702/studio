'use server';
/**
 * @fileOverview An AI agent to optimize images for mobile viewing.
 *
 * - optimizeImage - A function that optimizes an image using AI to reduce load times and bandwidth usage.
 * - OptimizeImageInput - The input type for the optimizeImage function.
 * - OptimizeImageOutput - The return type for the optimizeImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "An image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OptimizeImageInput = z.infer<typeof OptimizeImageInputSchema>;

const OptimizeImageOutputSchema = z.object({
  optimizedImageDataUri: z
    .string()
    .describe('The optimized image as a data URI.'),
});
export type OptimizeImageOutput = z.infer<typeof OptimizeImageOutputSchema>;

export async function optimizeImage(input: OptimizeImageInput): Promise<OptimizeImageOutput> {
  return optimizeImageFlow(input);
}

const optimizeImagePrompt = ai.definePrompt({
  name: 'optimizeImagePrompt',
  input: {schema: OptimizeImageInputSchema},
  output: {schema: OptimizeImageOutputSchema},
  prompt: [
    {
      media: {url: '{{imageDataUri}}'},
    },
    {
      text: `Optimize the above image for mobile viewing to reduce load times and bandwidth usage. Return the optimized image as a data URI.
      Ensure that the output image retains visual quality while minimizing file size.`,
    },
  ],
  model: 'googleai/gemini-2.5-flash-image-preview',
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const optimizeImageFlow = ai.defineFlow(
  {
    name: 'optimizeImageFlow',
    inputSchema: OptimizeImageInputSchema,
    outputSchema: OptimizeImageOutputSchema,
  },
  async input => {
    const {media} = await optimizeImagePrompt(input);
    return {optimizedImageDataUri: media!.url!};
  }
);

