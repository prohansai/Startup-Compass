import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";

interface InputStateProps {
  onGenerate: (input: string) => void;
}

export const InputState = ({ onGenerate }: InputStateProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (input.trim()) {
      onGenerate(input);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by AI Agents</span>
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            AI-Powered Market Research
          </h1>
          
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Enter your business idea, and our agents will generate a full market report.
          </p>
        </div>

        <div className="space-y-4">
          <Textarea
            placeholder="e.g., An AI-powered app for complex dietary needs..."
            className="min-h-[200px] resize-none text-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <Button 
            size="lg" 
            className="w-full text-lg h-14 shadow-glow"
            onClick={handleSubmit}
            disabled={!input.trim()}
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
};
