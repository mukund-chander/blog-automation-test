import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Hash, CheckCircle2, Loader2 } from "lucide-react";

interface KeywordGeneratorNodeProps {
  brandDescription: string;
  keywords: {
    shortTail: string[];
    longTail: string[];
  };
  onChange: (keywords: { shortTail: string[]; longTail: string[] }) => void;
  isActive: boolean;
  isComplete: boolean;
  isRunning: boolean;
}

export default function KeywordGeneratorNode({
  brandDescription,
  keywords,
  onChange,
  isActive,
  isComplete,
  isRunning,
}: KeywordGeneratorNodeProps) {
  useEffect(() => {
    if (isRunning && brandDescription) {
      // Simulate keyword generation
      setTimeout(() => {
        const mockKeywords = {
          shortTail: [
            "sustainable fashion",
            "eco clothing",
            "ethical fashion",
            "green apparel",
          ],
          longTail: [
            "sustainable fashion brands for women",
            "eco-friendly clothing materials",
            "ethical fashion manufacturing process",
            "best sustainable fashion brands 2024",
          ],
        };
        onChange(mockKeywords);
      }, 1500);
    }
  }, [isRunning, brandDescription]);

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
            <Hash className="w-6 h-6 text-slate-600" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Keyword Generator
              </h3>
              <p className="text-sm text-slate-600">
                Generate SEO keywords from brand description
              </p>
            </div>
            {isComplete && (
              <span className="text-sm font-medium text-green-600">
                Complete
              </span>
            )}
          </div>

          {keywords.shortTail.length > 0 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">
                  Short-tail Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {keywords.shortTail.map((keyword, index) => (
                    <Badge key={index} variant="secondary">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">
                  Long-tail Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {keywords.longTail.map((keyword, index) => (
                    <Badge key={index} variant="outline">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isRunning && (
            <p className="text-sm text-blue-600">Generating keywords...</p>
          )}
        </div>
      </div>
    </Card>
  );
}
