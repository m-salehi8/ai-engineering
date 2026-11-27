import { SlideData } from '../types/slides'
import { IntroVisual } from './visuals/IntroVisual'
import { OfflineReadinessVisual } from './visuals/OfflineReadinessVisual'
import { WorkflowPipelineVisual } from './visuals/WorkflowPipelineVisual'
import { VibeCodingVisual } from './visuals/VibeCodingVisual'
import { SpeedIllusionVisual } from './visuals/SpeedIllusionVisual'
import { MaintainabilityGapVisual } from './visuals/MaintainabilityGapVisual'
import { ProductionDisastersVisual } from './visuals/ProductionDisastersVisual'
import { AiSecurityVisual } from './visuals/AiSecurityVisual'
import { AiNativeTeamsVisual } from './visuals/AiNativeTeamsVisual'
import { ProductEngineerVisual } from './visuals/ProductEngineerVisual'
import { JuniorSqueezeVisual } from './visuals/JuniorSqueezeVisual'
import { IranMarketVisual } from './visuals/IranMarketVisual'
import { IranLeadersVisual } from './visuals/IranLeadersVisual'
import { JevonsORingVisual } from './visuals/JevonsORingVisual'
import { AgenticCicdVisual } from './visuals/AgenticCicdVisual'
import { ActionPlanVisual } from './visuals/ActionPlanVisual'
import { MaturityFunnelVisual } from './visuals/MaturityFunnelVisual'
import { WorkforceSplitVisual } from './visuals/WorkforceSplitVisual'
import { Roadmap2027Visual } from './visuals/Roadmap2027Visual'

interface SlideVisualRendererProps {
  visualType: SlideData['visualType']
  onOpenQA: () => void
}

export function SlideVisualRenderer({ visualType, onOpenQA }: SlideVisualRendererProps) {
  switch (visualType) {
    case 'intro':
      return <IntroVisual />
    case 'offline-readiness':
      return <OfflineReadinessVisual />
    case 'workflow-pipeline':
      return <WorkflowPipelineVisual />
    case 'vibe-coding':
      return <VibeCodingVisual />
    case 'speed-illusion':
      return <SpeedIllusionVisual />
    case 'maintainability-gap':
      return <MaintainabilityGapVisual />
    case 'production-disasters':
      return <ProductionDisastersVisual />
    case 'ai-security':
      return <AiSecurityVisual />
    case 'ai-native-teams':
      return <AiNativeTeamsVisual />
    case 'product-engineer':
      return <ProductEngineerVisual />
    case 'junior-squeeze':
      return <JuniorSqueezeVisual />
    case 'iran-market':
      return <IranMarketVisual />
    case 'iran-leaders':
      return <IranLeadersVisual />
    case 'jevons-oring':
      return <JevonsORingVisual />
    case 'agentic-cicd':
      return <AgenticCicdVisual />
    case 'maturity-funnel':
      return <MaturityFunnelVisual />
    case 'workforce-split':
      return <WorkforceSplitVisual />
    case 'roadmap-2027':
      return <Roadmap2027Visual />
    case 'action-plan':
      return <ActionPlanVisual onOpenQA={onOpenQA} />
  }
}
