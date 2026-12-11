import { useState, useEffect, useRef } from "react";
import { InputState } from "@/components/InputState";
import { LoadingState } from "@/components/LoadingState";
import { ResultsState } from "@/components/ResultsState";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { convertKeysToCamel } from "@/lib/utils";

type AppState = "input" | "loading" | "results";

interface ReportData {
  marketResearch: {
    executiveVerdict: string;
    ultimateNiche: {
      targetAudience: string;
      unmetNeed: string;
    };
    goToMarketPlan: {
      phase1: string[];
      phase2: string[];
    };
    consolidatedSwot: {
      strengths: string[];
      weaknesses: string[];
      opportunities: string[];
      threats: string[];
    };
    // ADD THESE NEW FIELDS:
    leanCanvas?: any;
    competitorLandscape?: Array<{
      name: string;
      website: string;
      valueProposition: string;
      pricingStrategy: string;
    }>;
    rawTrends?: Array<{
      trend: string;
      evidence: string;
    }>;
    marketSources?: {
      marketSizeSource: string;
      demographicsSource: string;
    };
  };
  contentStrategy: {
    brandVoicePersona: string;
    hooks: string[];
    taglineSuggestions: string[];
    keywords: string[];
    hashtags: string[];
    blogPost: string;
    linkedinPost: string;
    instagramCampaign: Array<{
      stage: string;
      caption: string;
      visualConcept: string;
    }>;
  };
}

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("input");
  const [userInput, setUserInput] = useState("");
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);
  const pollingInterval = useRef<NodeJS.Timeout | null>(null);

  const handleGenerate = async (input: string) => {
    setUserInput(input);
    setCurrentState("loading");

    try {
      // Step 1: Insert row into jobs table
      const { data: jobData, error: insertError } = await supabase
        .from('jobs')
        .insert({ input_idea: input })
        .select('id')
        .single();

      if (insertError) {
        throw new Error(`Failed to create job in database: ${insertError.message}`);
      }

      if (!jobData?.id) {
        throw new Error("Failed to get job ID from database");
      }

      const jobId = jobData.id;
      setCurrentJobId(jobId);

      // Step 2: Call n8n webhook with the jobId
      const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
      if (!webhookUrl) {
        throw new Error("Missing VITE_N8N_WEBHOOK_URL environment variable");
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobId }),
      });

      // Step 3: Set up realtime listener for this specific job
      setupRealtimeListener(jobId);
    } catch (error) {
      console.error("Error creating job:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to start report generation. Please try again.",
        variant: "destructive",
      });
      setCurrentState("input");
    }
  };

  const setupRealtimeListener = (jobId: string) => {
    console.log('Setting up realtime listener for job:', jobId);

    const channel = supabase
      .channel(`job-updates-${jobId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'jobs',
          filter: `id=eq.${jobId}`
        },
        (payload) => {
          console.log('Realtime update received:', payload);
          console.log('Status:', payload.new.status);
          console.log('Final report present:', !!payload.new.final_report);

          // Check if status is exactly 'complete'
          if (payload.new.status === 'complete') {
            console.log('Job complete! Processing results...');

            if (payload.new.final_report) {
              // Bind the final_report data to reportData state
              const sanitizedData = convertKeysToCamel(payload.new.final_report);
              setReportData(sanitizedData);

              // Switch to results state
              setCurrentState("results");

              toast({
                title: "Report Ready",
                description: "Your market research report is complete!",
              });

              // Unsubscribe from channel
              supabase.removeChannel(channel);
            } else {
              console.error('Job marked complete but no final_report data');
              toast({
                title: "Error",
                description: "Report completed but data is missing",
                variant: "destructive",
              });
            }
          }
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
        if (status === 'SUBSCRIBED') {
          console.log('Successfully subscribed to job updates');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('Failed to subscribe to realtime updates');
          toast({
            title: "Connection Error",
            description: "Failed to set up realtime updates. The page will refresh when complete.",
            variant: "destructive",
          });
        }
      });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Clean up any active channels
      supabase.removeAllChannels();
    };
  }, []);

  const handleReset = () => {
    setCurrentState("input");
    setUserInput("");
    setReportData(null);
    setCurrentJobId(null);

    // Clean up any active channels
    supabase.removeAllChannels();
  };

  return (
    <div className="min-h-screen bg-background">
      {currentState === "input" && <InputState onGenerate={handleGenerate} />}
      {currentState === "loading" && <LoadingState />}
      {currentState === "results" && reportData && (
        <ResultsState onReset={handleReset} businessIdea={userInput} reportData={reportData} />
      )}
    </div>
  );
};

export default Index;
