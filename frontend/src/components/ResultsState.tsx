import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MarketResearchTab } from "@/components/results/MarketResearchTab";
import { ContentStrategyTab } from "@/components/results/ContentStrategyTab";
import { ArrowLeft } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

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
    // ADD THESE NEW FIELDS HERE TOO:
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

interface ResultsStateProps {
  onReset: () => void;
  businessIdea: string;
  reportData: ReportData;
}

export const ResultsState = ({ onReset, businessIdea, reportData }: ResultsStateProps) => {
  const handleDownloadPDF = async () => {
    const reportElement = document.getElementById('report-content');
    if (!reportElement) return;

    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    let heightLeft = imgHeight * ratio;
    let position = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    heightLeft -= pdfHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight * ratio;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio);
      heightLeft -= pdfHeight;
    }

    pdf.save('market-report.pdf');
  };

  return (
    <div className="min-h-screen p-6">
      <div id="report-content" className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Button variant="ghost" onClick={onReset} className="mb-2 no-print">
              <ArrowLeft className="mr-2 h-4 w-4" />
              New Report
            </Button>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              Your Report is Ready
            </h1>
            <p className="text-muted-foreground">Analysis for: {businessIdea}</p>
          </div>
          <Button onClick={handleDownloadPDF} className="no-print">
            Download Report
          </Button>
        </div>

        <Tabs defaultValue="market" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="market">Market Research</TabsTrigger>
            <TabsTrigger value="content">Content Strategy</TabsTrigger>
          </TabsList>

          <TabsContent value="market" className="space-y-6">
            <MarketResearchTab data={reportData.marketResearch} />
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <ContentStrategyTab data={reportData.contentStrategy} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
