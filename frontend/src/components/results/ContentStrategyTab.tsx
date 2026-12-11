import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Megaphone, Hash, FileText, Linkedin, Instagram } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface BrandVoicePersona {
  tone: string;
  style: string;
  audienceConnection: string;
}

interface ContentStrategyData {
  brandVoicePersona: string | BrandVoicePersona;
  hooks: string[] | string;
  taglineSuggestions: string[] | string;
  keywords: string[] | string;
  hashtags: string[] | string;
  blogPost: string;
  linkedinPost: string;
  instagramCampaign: Array<{
    stage: string;
    caption: string;
    visualConcept: string;
  }> | string;
}

interface ContentStrategyTabProps {
  data: ContentStrategyData;
}

export const ContentStrategyTab = ({ data }: ContentStrategyTabProps) => {
  // Parse JSON strings from backend
  const parseBrandVoice = (input: string | BrandVoicePersona): BrandVoicePersona | null => {
    if (typeof input === 'string') {
      try {
        return JSON.parse(input);
      } catch {
        return null;
      }
    }
    return input;
  };

  const parseArray = (input: string[] | string): string[] => {
    if (typeof input === 'string') {
      try {
        return JSON.parse(input);
      } catch {
        return [];
      }
    }
    return Array.isArray(input) ? input : [];
  };

  const brandVoice = data?.brandVoicePersona ? parseBrandVoice(data.brandVoicePersona) : null;
  const hooks = data?.hooks ? parseArray(data.hooks) : [];
  const taglines = data?.taglineSuggestions ? parseArray(data.taglineSuggestions) : [];
  const keywords = data?.keywords ? parseArray(data.keywords) : [];
  const hashtags = data?.hashtags ? parseArray(data.hashtags) : [];
  const instagramCampaign = data?.instagramCampaign 
    ? (typeof data.instagramCampaign === 'string' 
      ? (() => { try { return JSON.parse(data.instagramCampaign); } catch { return []; } })()
      : Array.isArray(data.instagramCampaign) ? data.instagramCampaign : [])
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-2 print:grid-cols-1 print:gap-4">
      {/* Left Column */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Brand Voice & Persona
            </CardTitle>
          </CardHeader>
          <CardContent>
            {brandVoice ? (
              <div className="space-y-3 text-muted-foreground">
                <div>
                  <span className="font-medium text-foreground">Tone:</span> {brandVoice.tone}
                </div>
                <div>
                  <span className="font-medium text-foreground">Style:</span> {brandVoice.style}
                </div>
                <div>
                  <span className="font-medium text-foreground">Audience Connection:</span> {brandVoice.audienceConnection}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">No brand voice data available</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-primary" />
              Hooks & Taglines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              {hooks.map((hook, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{hook}</span>
                </li>
              ))}
              {taglines.map((tagline, index) => (
                <li key={`tagline-${index}`} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{tagline}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="h-5 w-5 text-primary" />
              Keywords & Hashtags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword, index) => (
                <Badge key={`keyword-${index}`} variant="secondary">{keyword}</Badge>
              ))}
              {hashtags.map((hashtag, index) => (
                <Badge key={`hashtag-${index}`} variant="secondary">{hashtag}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Generated Blog Post
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-muted-foreground prose-headings:text-foreground prose-strong:text-foreground prose-h3:text-lg prose-h3:font-semibold prose-h3:mb-3 prose-h3:mt-4 print:break-inside-avoid">
              <ReactMarkdown>{data?.blogPost || ''}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-primary" />
              Generated LinkedIn Post
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap print:break-inside-avoid">
              {data?.linkedinPost || ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-primary" />
              Instagram Campaign
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm print:break-inside-avoid">
              {instagramCampaign.map((campaign, index) => (
                <div key={index} className="print:break-inside-avoid">
                  <h4 className="font-semibold text-foreground mb-2">{campaign.stage}</h4>
                  <div className="space-y-2">
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      <span className="font-medium text-foreground">Caption:</span> {campaign.caption}
                    </p>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      <span className="font-medium text-foreground">Visual Concept:</span> {campaign.visualConcept}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
