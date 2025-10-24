import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Download } from "lucide-react";
import BrandInputNode from "./nodes/BrandInputNode";
import KeywordGeneratorNode from "./nodes/KeywordGeneratorNode";
import BlogGeneratorNode from "./nodes/BlogGeneratorNode";
import ImageGeneratorNode from "./nodes/ImageGeneratorNode";

export interface WorkflowData {
  brandDescription: string;
  keywords: {
    shortTail: string[];
    longTail: string[];
  };
  blogContent: string;
  images: string[];
}

export default function WorkflowCanvas() {
  const [workflowData, setWorkflowData] = useState<WorkflowData>({
    brandDescription: "",
    keywords: { shortTail: [], longTail: [] },
    blogContent: "",
    images: [],
  });

  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const updateWorkflowData = (key: keyof WorkflowData, value: any) => {
    setWorkflowData((prev) => ({ ...prev, [key]: value }));
  };

  const runWorkflow = async () => {
    setIsRunning(true);
    setCurrentStep(1);
    
    // Simulate workflow execution
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCurrentStep(2);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setCurrentStep(3);
    
    await new Promise((resolve) => setTimeout(resolve, 2500));
    setCurrentStep(4);
    
    setIsRunning(false);
  };

  const downloadBlog = () => {
    const content = `# Blog Post\n\n${workflowData.blogContent}\n\n## Images\n${workflowData.images.join("\n")}`;
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blog-post.md";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Blog Automation Workflow
            </h1>
            <p className="text-slate-600">
              Generate SEO-optimized blog posts with AI-powered content and images
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={runWorkflow}
              disabled={!workflowData.brandDescription || isRunning}
              size="lg"
              className="gap-2"
            >
              <Play className="w-4 h-4" />
              {isRunning ? "Running..." : "Run Workflow"}
            </Button>
            <Button
              onClick={downloadBlog}
              disabled={!workflowData.blogContent}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <BrandInputNode
            value={workflowData.brandDescription}
            onChange={(value) => updateWorkflowData("brandDescription", value)}
            isActive={currentStep === 0 || currentStep === 1}
            isComplete={currentStep > 1}
          />

          <div className="flex justify-center">
            <div className="w-0.5 h-8 bg-slate-300" />
          </div>

          <KeywordGeneratorNode
            brandDescription={workflowData.brandDescription}
            keywords={workflowData.keywords}
            onChange={(value) => updateWorkflowData("keywords", value)}
            isActive={currentStep === 2}
            isComplete={currentStep > 2}
            isRunning={isRunning && currentStep === 2}
          />

          <div className="flex justify-center">
            <div className="w-0.5 h-8 bg-slate-300" />
          </div>

          <BlogGeneratorNode
            brandDescription={workflowData.brandDescription}
            keywords={workflowData.keywords}
            blogContent={workflowData.blogContent}
            onChange={(value) => updateWorkflowData("blogContent", value)}
            isActive={currentStep === 3}
            isComplete={currentStep > 3}
            isRunning={isRunning && currentStep === 3}
          />

          <div className="flex justify-center">
            <div className="w-0.5 h-8 bg-slate-300" />
          </div>

          <ImageGeneratorNode
            blogContent={workflowData.blogContent}
            images={workflowData.images}
            onChange={(value) => updateWorkflowData("images", value)}
            isActive={currentStep === 4}
            isComplete={currentStep > 4}
            isRunning={isRunning && currentStep === 4}
          />
        </div>
      </div>
    </div>
  );
}
