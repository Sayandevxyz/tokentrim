import { z } from "zod";

export const PROVIDER_IDS = [
  "openai",
  "anthropic",
  "google",
  "mistral",
  "deepseek",
  "groq",
  "together",
] as const;

export type ProviderId = (typeof PROVIDER_IDS)[number];

export const TASK_TYPES = [
  "chat",
  "classification_extraction",
  "summarisation",
  "code_gen",
  "rag_qa",
  "agentic",
] as const;

export type TaskType = (typeof TASK_TYPES)[number];

export const QUALITY_REQUIREMENTS = [
  "frontier",
  "good_enough",
  "cheapest",
] as const;

export type QualityRequirement = (typeof QUALITY_REQUIREMENTS)[number];

export const MODEL_TIERS = ["flagship", "mid", "smallest"] as const;
export type ModelTier = (typeof MODEL_TIERS)[number];

export const SAVINGS_TIERS = ["high", "moderate", "efficient"] as const;
export type SavingsTier = (typeof SAVINGS_TIERS)[number];

export const SPEND_BANDS = [
  "under_500",
  "500_to_2500",
  "2500_to_10000",
  "10000_to_50000",
  "over_50000",
] as const;

export type SpendBand = (typeof SPEND_BANDS)[number];

export const LEAD_INTENTS = ["report", "price_drop_alert", "meterline_demo"] as const;
export type LeadIntent = (typeof LEAD_INTENTS)[number];

export const WorkloadLineInputSchema = z.object({
  id: z.string().min(1).max(64),
  label: z.string().trim().max(120).optional(),
  modelId: z.string().min(1).max(128),
  requestsPerMonth: z.number().int().min(1).max(1_000_000_000),
  avgInputTokens: z.number().int().min(1).max(1_000_000),
  avgOutputTokens: z.number().int().min(1).max(200_000),
  taskType: z.enum(TASK_TYPES),
  qualityRequirement: z.enum(QUALITY_REQUIREMENTS),
  repeatedPrefixPct: z.number().min(0).max(100),
  batchablePct: z.number().min(0).max(100),
});

export type WorkloadLineInput = z.infer<typeof WorkloadLineInputSchema>;

export const WorkloadInputListSchema = z
  .array(WorkloadLineInputSchema)
  .min(1, "Add at least one workload line")
  .max(20, "Maximum 20 workload lines per report");

export const INTAKE_TRACKED_FIELDS = [
  "modelId",
  "requestsPerMonth",
  "avgInputTokens",
  "avgOutputTokens",
  "taskType",
  "qualityRequirement",
  "repeatedPrefixPct",
  "batchablePct",
] as const;

export type IntakeTrackedField = (typeof INTAKE_TRACKED_FIELDS)[number];

export const IntakeExtractedLineSchema = WorkloadLineInputSchema.extend({
  inferredFields: z.array(z.enum(INTAKE_TRACKED_FIELDS)).default([]),
  assumptions: z.string().trim().max(300).optional(),
});

export type IntakeExtractedLine = z.infer<typeof IntakeExtractedLineSchema>;

export const AiIntakeResponseSchema = z.object({
  lines: z.array(IntakeExtractedLineSchema).min(1).max(10),
  summary: z.string().trim().min(1).max(500),
});

export type AiIntakeResponse = z.infer<typeof AiIntakeResponseSchema>;

export const AiIntakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(10, "Please describe your workload in at least 10 characters.")
    .max(2000, "Workload description must be 2,000 characters or fewer."),
});

export const LeadCaptureInputSchema = z.object({
  reportSlug: z.string().min(4).max(32),
  email: z.string().trim().email("Enter a valid work or personal email address").max(254),
  company: z.string().trim().max(120).optional(),
  role: z.string().trim().max(120).optional(),
  spendBand: z.enum(SPEND_BANDS).optional(),
  intent: z.enum(LEAD_INTENTS).default("report"),
});

export type LeadCaptureInput = z.infer<typeof LeadCaptureInputSchema>;

export interface CostLevers {
  downgrade: number;
  routing: number;
  caching: number;
  batch: number;
  committedCapacity: number;
}

export interface ModelOption {
  modelId: string;
  displayName: string;
  provider: ProviderId;
  qualityTier: QualityRequirement;
  monthlyCost: number;
  tradeOff: string;
}

export interface LineCostBreakdown {
  lineId: string;
  label: string;
  currentModelId: string;
  recommendedModelId: string;
  easyRouteModelId: string | null;
  easySplitPct: number;
  currentMonthlyCost: number;
  optimisedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  levers: CostLevers;
  topOptions: ModelOption[];
  reason: string;
}

export interface CostReport {
  lines: LineCostBreakdown[];
  totals: {
    currentMonthlySpend: number;
    optimisedMonthlySpend: number;
    monthlySavings: number;
    annualSavings: number;
    savingsPct: number;
    levers: CostLevers;
  };
  savingsTier: SavingsTier;
  generatedAt: string;
}
