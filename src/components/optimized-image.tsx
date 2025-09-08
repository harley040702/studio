'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { optimizeImage } from '@/ai/flows/optimize-images-with-ai';
import type { ImageProps } from 'next/image';

interface OptimizedImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  alt: string;
  containerClassName?: string;
  withOptimization?: boolean;
}

export default function OptimizedImage({ src, alt, containerClassName, withOptimization = false, ...props }: OptimizedImageProps) {
  const [optimizedSrc, setOptimizedSrc] = useState<string | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const { toast } = useToast();

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
      }
      const blob = await response.blob();
      const reader = new FileReader();
      
      reader.onloadend = async () => {
        try {
          const base64data = reader.result as string;
          if (!base64data) {
            throw new Error('Failed to read image as data URI.');
          }
          
          const result = await optimizeImage({ imageDataUri: base64data });
          if (result.optimizedImageDataUri) {
            setOptimizedSrc(result.optimizedImageDataUri);
            toast({
              title: 'Success',
              description: 'Image optimized successfully!',
            });
          } else {
            throw new Error('Optimization returned no image.');
          }
        } catch (innerError) {
          console.error('Image optimization processing failed:', innerError);
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to process image optimization.',
          });
        } finally {
          setIsOptimizing(false);
        }
      };

      reader.onerror = () => {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to read image data.',
        });
        setIsOptimizing(false);
      };

      reader.readAsDataURL(blob);

    } catch (error) {
      console.error('Image fetch failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to fetch image for optimization.',
      });
      setIsOptimizing(false);
    }
  };

  const currentSrc = optimizedSrc || src;

  return (
    <div className={`relative ${containerClassName || ''}`}>
      <Image src={currentSrc} alt={alt} {...props} unoptimized={!!optimizedSrc} />
      {withOptimization && (
        <div className="absolute top-4 right-4 z-20">
          <Button
            size="sm"
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="bg-accent/80 hover:bg-accent text-accent-foreground backdrop-blur-sm"
          >
            {isOptimizing ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span className="ml-2 hidden sm:inline">
              {isOptimizing ? 'Optimizing...' : 'Optimize AI'}
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
