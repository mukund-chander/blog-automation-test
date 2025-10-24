import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-4">
          <Sparkles className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-5xl font-bold text-slate-900">
          Blog Automation Tool
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Generate SEO-optimized blog posts with AI-powered keyword research,
          content creation, and image generation
        </p>
        <Button
          size="lg"
          onClick={() => navigate("/blog-automation")}
          className="mt-8"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}