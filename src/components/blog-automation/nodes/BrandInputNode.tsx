import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Building2, CheckCircle2 } from "lucide-react";

interface BrandInputNodeProps {
  value: string;
  onChange: (value: string) => void;
  isActive: boolean;
  isComplete: boolean;
}

export default function BrandInputNode({
  value,
  onChange,
  isActive,
  isComplete,
}: BrandInputNodeProps) {
  return (
    <Card
      className={`p-6 transition-all ${
        isActive
          ? "ring-2 ring-blue-500 shadow-lg"
          : isComplete
          ? "ring-2 ring-green-500"
          : ""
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
          {isComplete ? (
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          ) : (
            <Building2
              className={`w-6 h-6 ${
                isActive ? "text-blue-600" : "text-slate-600"
              }`}
            />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Brand Description
              </h3>
              <p className="text-sm text-slate-600">
                Provide a brief description of your company brand
              </p>
            </div>
            {isComplete && (
              <span className="text-sm font-medium text-green-600">
                Complete
              </span>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="brand-description">Description</Label>
            <Textarea
              id="brand-description"
              placeholder="e.g., We are a sustainable fashion brand focused on eco-friendly materials and ethical manufacturing..."
              value={value}
              onChange={(e) => onChange(e.target.value)}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-slate-500">
              This will be used to generate relevant keywords and blog content
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
