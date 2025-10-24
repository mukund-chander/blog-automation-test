import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Image, CheckCircle2, Loader2 } from "lucide-react";

interface ImageGeneratorNodeProps {
  blogContent: string;
  images: string[];
  onChange: (images: string[]) => void;
  isActive: boolean;
  isComplete: boolean;
  isRunning: boolean;
}

export default function ImageGeneratorNode({
  blogContent,
  images,
  onChange,
  isActive,
  isComplete,
  isRunning,
}: ImageGeneratorNodeProps) {
  useEffect(() => {
    if (isRunning && blogContent) {
      // Simulate image generation with Unsplash placeholders
      setTimeout(() => {
        const mockImages = [
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
          "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
        ];
        onChange(mockImages);
      }, 2500);
    }
  }, [isRunning, blogContent]);

  return (
    <Card
      className={`p-6 transition-all ${
        isActive
          ? "ring-2 ring-blue-500 shadow-lg"
          : isComplete
          ? "ring-2 ring-green-500"
          : "opacity-60"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`p-3 rounded-lg ${
            isComplete
              ? "bg-green-100"
              : isActive
              ? "bg-blue-100"
              : "bg-slate-100"
          }`}
        >
          {isRunning ? (
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          ) : isComplete ? (
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          ) : (
            <Image className="w-6 h-6 text-slate-600" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Image Generator
              </h3>
              <p className="text-sm text-slate-600">
                Generate relevant images using Midjourney
              </p>
            </div>
            {isComplete && (
              <span className="text-sm font-medium text-green-600">
                Complete
              </span>
            )}
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-video rounded-lg overflow-hidden border border-slate-200"
                >
                  <img
                    src={image}
                    alt={`Generated image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {isRunning && (
            <p className="text-sm text-blue-600">
              Generating images with Midjourney...
            </p>
          )}

          {!isRunning && images.length === 0 && (
            <p className="text-sm text-slate-500">
              Images will be generated based on blog content
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
