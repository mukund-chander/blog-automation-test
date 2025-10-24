import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, CheckCircle2, Loader2 } from "lucide-react";

interface BlogGeneratorNodeProps {
  brandDescription: string;
  keywords: {
    shortTail: string[];
    longTail: string[];
  };
  blogContent: string;
  onChange: (content: string) => void;
  isActive: boolean;
  isComplete: boolean;
  isRunning: boolean;
}

export default function BlogGeneratorNode({
  brandDescription,
  keywords,
  blogContent,
  onChange,
  isActive,
  isComplete,
  isRunning,
}: BlogGeneratorNodeProps) {
  useEffect(() => {
    if (isRunning && keywords.shortTail.length > 0) {
      // Simulate blog generation
      setTimeout(() => {
        const mockBlog = `# The Future of Sustainable Fashion: A Complete Guide

In today's world, ${brandDescription.toLowerCase()}

## Understanding Sustainable Fashion

Sustainable fashion represents a growing movement and process of fostering change to fashion products and the fashion system towards greater ecological integrity and social justice. ${keywords.shortTail[0]} has become more than just a trend—it's a necessity for our planet's future.

## Key Benefits of Eco-Friendly Clothing

When you choose ${keywords.shortTail[1]}, you're making a conscious decision to:

- Reduce environmental impact
- Support ethical labor practices
- Invest in quality over quantity
- Minimize textile waste

## The Rise of Ethical Fashion Brands

${keywords.longTail[0]} are leading the charge in transforming the industry. These brands prioritize transparency, fair wages, and environmentally responsible practices.

## Sustainable Materials Matter

${keywords.longTail[1]} include organic cotton, recycled polyester, hemp, and Tencel. Each material offers unique benefits while reducing the fashion industry's carbon footprint.

## Making the Switch

Transitioning to ${keywords.shortTail[2]} doesn't have to be overwhelming. Start small by:

1. Researching brands that align with your values
2. Investing in versatile, timeless pieces
3. Learning about fabric certifications
4. Supporting local and transparent manufacturers

## Conclusion

The future of fashion is sustainable, ethical, and conscious. By choosing ${keywords.shortTail[3]}, you're not just making a purchase—you're making a statement about the world you want to live in.`;
        
        onChange(mockBlog);
      }, 2000);
    }
  }, [isRunning, keywords]);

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
            <FileText className="w-6 h-6 text-slate-600" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Blog Generator
              </h3>
              <p className="text-sm text-slate-600">
                Create SEO-optimized blog content
              </p>
            </div>
            {isComplete && (
              <span className="text-sm font-medium text-green-600">
                Complete
              </span>
            )}
          </div>

          {blogContent && (
            <ScrollArea className="h-64 w-full rounded-md border p-4 bg-white">
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans">
                  {blogContent}
                </pre>
              </div>
            </ScrollArea>
          )}

          {isRunning && (
            <p className="text-sm text-blue-600">Generating blog content...</p>
          )}
        </div>
      </div>
    </Card>
  );
}
