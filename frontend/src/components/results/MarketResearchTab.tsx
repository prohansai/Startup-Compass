// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { CheckCircle2, Target, Rocket, TrendingUp, AlertTriangle, Shield, Lightbulb } from "lucide-react";

// interface MarketResearchData {
//   executiveVerdict: string;
//   ultimateNiche: {
//     targetAudience: string;
//     unmetNeed: string;
//   };
//   goToMarketPlan: {
//     phase1: string[];
//     phase2: string[];
//   };
//   consolidatedSwot: {
//     strengths: string[];
//     weaknesses: string[];
//     opportunities: string[];
//     threats: string[];
//   };
// }

// interface MarketResearchTabProps {
//   data: MarketResearchData;
// }

// export const MarketResearchTab = ({ data }: MarketResearchTabProps) => {
//   // Handle both camelCase and snake_case from backend
//   const dataWithFallback = data as any;
  
//   // Add safety checks for all nested data - try both camelCase and snake_case
//   const goToMarket = dataWithFallback?.goToMarketPlan || dataWithFallback?.go_to_market_plan || {};
//   const swot = dataWithFallback?.consolidatedSwot || dataWithFallback?.consolidated_swot || {};
//   const niche = dataWithFallback?.ultimateNiche || dataWithFallback?.ultimate_niche || {};
  
//   const phase1 = goToMarket?.phase1 || goToMarket?.phase_1 || [];
//   const phase2 = goToMarket?.phase2 || goToMarket?.phase_2 || [];
  
//   // const strengths = swot?.strengths || [];
//   // const weaknesses = swot?.weaknesses || [];
//   // const opportunities = swot?.opportunities || [];
//   // const threats = swot?.threats || [];
//   // Check for lowercase, Title Case, and UPPERCASE to be safe
//   const strengths = swot?.strengths || swot?.Strengths || swot?.STRENGTHS || [];
//   const weaknesses = swot?.weaknesses || swot?.Weaknesses || swot?.WEAKNESSES || [];
//   const opportunities = swot?.opportunities || swot?.Opportunities || swot?.OPPORTUNITIES || [];
//   const threats = swot?.threats || swot?.Threats || swot?.THREATS || [];

//   const verdict = dataWithFallback?.executiveVerdict || dataWithFallback?.executive_verdict || 'No data available';
//   const targetAudience = niche?.targetAudience || niche?.target_audience || 'No data available';
//   const unmetNeed = niche?.unmetNeed || niche?.unmet_need || 'No data available';

//   return (
//     <div className="space-y-6">
//       {/* Executive Verdict */}
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <CheckCircle2 className="h-5 w-5 text-green-500" />
//             Executive Verdict
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p className="text-muted-foreground leading-relaxed">
//             {verdict}
//           </p>
//         </CardContent>
//       </Card>

//       {/* Two Column Grid */}
//       <div className="grid gap-6 md:grid-cols-2">
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Target className="h-5 w-5 text-primary" />
//               Ultimate Niche
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3 text-muted-foreground leading-relaxed">
//               <div>
//                 <strong className="text-foreground">Target Audience:</strong>
//                 <p>{targetAudience}</p>
//               </div>
//               <div>
//                 <strong className="text-foreground">Unmet Need:</strong>
//                 <p>{unmetNeed}</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Rocket className="h-5 w-5 text-primary" />
//               Go-to-Market Plan
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4 text-muted-foreground">
//               {phase1.length > 0 && (
//                 <div>
//                   <h4 className="font-semibold text-foreground mb-2">Phase 1</h4>
//                   <ul className="space-y-2">
//                     {phase1.map((item, index) => (
//                       <li key={index} className="flex items-start gap-2">
//                         <span className="text-primary mt-1">•</span>
//                         <span>{item}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//               {phase2.length > 0 && (
//                 <div>
//                   <h4 className="font-semibold text-foreground mb-2">Phase 2</h4>
//                   <ul className="space-y-2">
//                     {phase2.map((item, index) => (
//                       <li key={index} className="flex items-start gap-2">
//                         <span className="text-primary mt-1">•</span>
//                         <span>{item}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* SWOT Analysis */}
//       <div className="space-y-4">
//         <h2 className="text-2xl font-semibold tracking-tight">SWOT Analysis</h2>
//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-green-500">
//                 <TrendingUp className="h-5 w-5" />
//                 Strengths
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2 text-sm text-muted-foreground">
//                 {strengths.map((item, index) => (
//                   <li key={index}>• {item}</li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-red-500">
//                 <AlertTriangle className="h-5 w-5" />
//                 Weaknesses
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2 text-sm text-muted-foreground">
//                 {weaknesses.map((item, index) => (
//                   <li key={index}>• {item}</li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-blue-500">
//                 <Lightbulb className="h-5 w-5" />
//                 Opportunities
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2 text-sm text-muted-foreground">
//                 {opportunities.map((item, index) => (
//                   <li key={index}>• {item}</li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-yellow-500">
//                 <Shield className="h-5 w-5" />
//                 Threats
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2 text-sm text-muted-foreground">
//                 {threats.map((item, index) => (
//                   <li key={index}>• {item}</li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Target, Rocket, TrendingUp, AlertTriangle, Shield, Lightbulb, Link as LinkIcon, Users, LayoutGrid } from "lucide-react";

interface MarketResearchData {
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
  leanCanvas?: any;
  competitorLandscape?: any[];
  rawTrends?: any[];
  marketSources?: any;
}

interface MarketResearchTabProps {
  data: MarketResearchData;
}

export const MarketResearchTab = ({ data }: MarketResearchTabProps) => {
  const dataWithFallback = data as any;
  
  const goToMarket = dataWithFallback?.goToMarketPlan || dataWithFallback?.go_to_market_plan || {};
  const swot = dataWithFallback?.consolidatedSwot || dataWithFallback?.consolidated_swot || {};
  const niche = dataWithFallback?.ultimateNiche || dataWithFallback?.ultimate_niche || {};
  
  const phase1 = goToMarket?.phase1 || goToMarket?.phase_1 || [];
  const phase2 = goToMarket?.phase2 || goToMarket?.phase_2 || [];
  
  const strengths = swot?.strengths || swot?.Strengths || swot?.STRENGTHS || [];
  const weaknesses = swot?.weaknesses || swot?.Weaknesses || swot?.WEAKNESSES || [];
  const opportunities = swot?.opportunities || swot?.Opportunities || swot?.OPPORTUNITIES || [];
  const threats = swot?.threats || swot?.Threats || swot?.THREATS || [];
  
  const verdict = dataWithFallback?.executiveVerdict || dataWithFallback?.executive_verdict || 'No data available';
  const targetAudience = niche?.targetAudience || niche?.target_audience || 'No data available';
  const unmetNeed = niche?.unmetNeed || niche?.unmet_need || 'No data available';

  // NEW DATA EXTRACTION
  const leanCanvas = dataWithFallback?.leanCanvas || dataWithFallback?.lean_canvas || {};
  const competitors = dataWithFallback?.competitorLandscape || dataWithFallback?.competitor_landscape || [];
  const rawTrends = dataWithFallback?.rawTrends || dataWithFallback?.raw_trends || [];
  const marketSources = dataWithFallback?.marketSources || dataWithFallback?.market_sources || {};

  return (
    <div className="space-y-8">
      {/* Executive Verdict */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            Executive Verdict
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {verdict}
          </p>
        </CardContent>
      </Card>

      {/* Two Column Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Ultimate Niche
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              <div>
                <strong className="text-foreground">Target Audience:</strong>
                <p>{targetAudience}</p>
              </div>
              <div>
                <strong className="text-foreground">Unmet Need:</strong>
                <p>{unmetNeed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rocket className="h-5 w-5 text-primary" />
              Go-to-Market Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-muted-foreground">
              {phase1.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Phase 1</h4>
                  <ul className="space-y-2">
                    {phase1.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {phase2.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Phase 2</h4>
                  <ul className="space-y-2">
                    {phase2.map((item: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NEW: Raw Trends & Sources */}
      {rawTrends.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Market Trends & Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              {rawTrends.map((trend: any, idx: number) => (
                <li key={idx} className="text-sm">
                  • {trend.trend}
                  {trend.evidence && (
                    <a href={trend.evidence} target="_blank" rel="noreferrer" className="ml-2 inline-flex items-center text-primary hover:underline text-xs">
                      <LinkIcon className="h-3 w-3 mr-1" /> Source
                    </a>
                  )}
                </li>
              ))}
            </ul>
            
            {(marketSources.marketSizeSource || marketSources.demographicsSource) && (
              <div className="mt-5 pt-4 border-t border-border flex flex-col sm:flex-row gap-4 text-sm">
                <span className="font-semibold text-foreground">Core Datapoints:</span>
                {marketSources.marketSizeSource && (
                  <a href={marketSources.marketSizeSource} target="_blank" rel="noreferrer" className="text-primary hover:underline flex items-center">
                    <LinkIcon className="h-3 w-3 mr-1"/> Market Size Data
                  </a>
                )}
                {marketSources.demographicsSource && (
                  <a href={marketSources.demographicsSource} target="_blank" rel="noreferrer" className="text-primary hover:underline flex items-center">
                    <LinkIcon className="h-3 w-3 mr-1"/> Demographics Data
                  </a>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* NEW: Competitor Landscape */}
      {competitors.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" /> Competitor Landscape
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {competitors.map((comp: any, idx: number) => (
              <Card key={idx}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex justify-between items-start">
                    <span>{comp.name}</span>
                    {comp.website && (
                      <a href={comp.website.startsWith('http') ? comp.website : `https://${comp.website}`} target="_blank" rel="noreferrer" className="text-primary text-sm font-normal hover:underline flex items-center mt-1">
                        <LinkIcon className="h-3 w-3 mr-1"/> Visit Site
                      </a>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  {comp.valueProposition && (
                    <div><strong className="text-foreground">Value Proposition:</strong> {comp.valueProposition}</div>
                  )}
                  {comp.pricingStrategy && (
                    <div><strong className="text-foreground">Pricing Strategy:</strong> {comp.pricingStrategy}</div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* NEW: Lean Canvas */}
      {Object.keys(leanCanvas).length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <LayoutGrid className="h-6 w-6 text-primary" /> Business Model Canvas
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(leanCanvas).map(([key, value]) => {
              // Filter out meta-keys that aren't canvas blocks
              if (key === 'MarketSizeValue' || key === 'ForecastTo' || key === 'GrowthRate') return null;
              if (!value || (Array.isArray(value) && value.length === 0)) return null;

              // Format camelCase key to Title Case (e.g. "RevenueStreams" -> "Revenue Streams")
              const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim();

              return (
                <Card key={key} className="bg-muted/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{formattedKey}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {Array.isArray(value) ? (
                      <ul className="list-disc pl-4 space-y-1">
                        {value.map((item: string, i: number) => <li key={i}>{item}</li>)}
                      </ul>
                    ) : (
                      <p>{String(value)}</p>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* SWOT Analysis */}
      <div className="space-y-4 pt-4">
        <h2 className="text-2xl font-semibold tracking-tight">SWOT Analysis</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-500">
                <TrendingUp className="h-5 w-5" />
                Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {strengths.map((item: string, index: number) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-500">
                <AlertTriangle className="h-5 w-5" />
                Weaknesses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {weaknesses.map((item: string, index: number) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-500">
                <Lightbulb className="h-5 w-5" />
                Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {opportunities.map((item: string, index: number) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-500">
                <Shield className="h-5 w-5" />
                Threats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {threats.map((item: string, index: number) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};