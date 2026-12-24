"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { takeGuideHandoff } from "@/lib/ask-roalla-handoff";
import {
  CONVERSION_GOAL_HANDOFF_KEY,
  CONVERSION_OFFER,
  CONVERSION_PATH,
  LOCALE_SWITCH_EVENT,
  conversionReviewCopy,
  type conversionEntry,
  type ConversionPlacement,
} from "@/lib/customer-conversion";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import toast from "react-hot-toast";
import {
  Briefcase,
  Layers,
  Sparkles,
  SearchCheck,
  ShieldCheck,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Loader2,
} from "lucide-react";
import {
  assembleEngagementFromContactHandoff,
  automationGoalFromNeedParam,
  hasIntentSubSelection,
  intentFromNeedParam,
  intentFromServiceParam,
  isDigitalIntent,
  parseAiGoal,
  parseAutomationGoal,
  parseConsultationIntent,
  parseConsultingFocus,
  parseEventGoal,
  parsePlatformType,
  parseWebsiteGoal,
  parseWorkshopTopic,
  resolveSkippedStep2Defaults,
  websiteGoalRequiresExistingSite,
  type AiGoal,
  type AutomationGoal,
  type ConsultationIntent,
  type ConsultingFocus,
  type EventGoal,
  type PlatformType,
  type WebsiteGoal,
  type WorkshopTopic,
} from "@/lib/consultation-request";
import { readAttributionFromSearch } from "@/lib/conversion-attribution";
import {
  EVIDENCE_STORAGE_KEYS,
  readEvidenceArtifact,
} from "@/lib/evidence-to-estimate";
import { shouldUseDigitalDiscoveryFunnel } from "@/lib/discovery-funnel";
import { parseEstimateItemsParam } from "@/lib/estimate-handoff";
import { clearContactProfile, readContactProfile, saveContactProfile } from "@/lib/contact-profile";
import { clearMenuChoice, menuInquirySource, readMenuChoice } from "@/lib/menu-attribution";
import { trackAnalyticsEvent } from "@/lib/analytics";
import {
  getPortfolioItem,
  isValidPortfolioReference,
  type PortfolioItemId,
} from "@/lib/digitalPortfolio";

function resolveSessionEvidence(fromTool: string | null) {
  const tool = fromTool?.trim() || "";
  if (tool === "digital-presence-snapshot") {
    return readEvidenceArtifact(EVIDENCE_STORAGE_KEYS.digitalPresenceSnapshot);
  }
  if (tool === "email-reach-brief") {
    return readEvidenceArtifact(EVIDENCE_STORAGE_KEYS.emailReachBrief);
  }
  return (
    readEvidenceArtifact(EVIDENCE_STORAGE_KEYS.digitalPresenceSnapshot) ||
    readEvidenceArtifact(EVIDENCE_STORAGE_KEYS.emailReachBrief)
  );
}

function buildEngagementForSubmit() {
  if (typeof window === "undefined") return undefined;
  const params = new URLSearchParams(window.location.search);
  const fromTool = params.get("from_tool");
  const estimateTool = params.get("estimate_tool");
  const artifact = estimateTool === "ai-business-team" ? null : resolveSessionEvidence(fromTool);
  const attribution = readAttributionFromSearch(params);

  return (
    assembleEngagementFromContactHandoff({
      estimateTotal: params.get("estimate_total"),
      estimateSummary: params.get("estimate_summary"),
      website: params.get("website"),
      fromTool,
      engagementEvidence: params.get("engagement_evidence"),
      estimateReferralCode: params.get("estimate_referral_code"),
      estimateRegion: params.get("estimate_region"),
      estimateTool,
      fromPage: params.get("from_page"),
      pricingVersion: params.get("estimate_pricing_version"),
      lineItems: parseEstimateItemsParam(params.get("estimate_items")),
      market: params.get("estimate_market"),
      clientValue: params.get("client_value"),
      clientsToPayback: params.get("clients_to_payback"),
      attribution,
      evidence: artifact
        ? {
            toolName: artifact.tool,
            url: artifact.url || artifact.domain,
            priorities: artifact.priorities,
            scores: artifact.scores,
            asOf: artifact.asOf,
          }
        : null,
    }) ?? undefined
  );
}

type FormState = {
  intent: ConsultationIntent | "";
  goal: string;
  timeline: string;
  consultingFocus: string;
  websiteGoal: string;
  hasExistingSite: string;
  platformType: string;
  automationGoal: string;
  aiGoal: string;
  eventGoal: string;
  workshopTopic: string;
  currentSiteUrl: string;
  industry: string;
  primaryOutcome: string;
  systemsToConnect: string;
  userScale: string;
  budgetBand: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  marketingConsent: boolean;
  website: string;
};

const initialState: FormState = {
  intent: "",
  goal: "",
  timeline: "",
  consultingFocus: "",
  websiteGoal: "",
  hasExistingSite: "",
  platformType: "",
  automationGoal: "",
  aiGoal: "",
  eventGoal: "",
  workshopTopic: "",
  currentSiteUrl: "",
  industry: "",
  primaryOutcome: "",
  systemsToConnect: "",
  userScale: "",
  budgetBand: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  marketingConsent: false,
  website: "",
};

type ConsultationRequestFormProps = {
  initialIntent?: ConsultationIntent | null;
  initialFocus?: ConsultingFocus | null;
  initialGoal?: string | null;
  /** Estimate handoff text; when set the message box becomes an optional note. */
  estimateGoal?: string | null;
  askRoallaHandoffId?: string | null;
  initialReference?: string | null;
  initialReferenceLabel?: string | null;
  initialReferenceImage?: string | null;
  initialWebsiteGoal?: WebsiteGoal | null;
  initialPlatformType?: PlatformType | null;
  initialAutomationGoal?: AutomationGoal | null;
  initialAiGoal?: AiGoal | null;
  initialEventGoal?: EventGoal | null;
  initialWorkshopTopic?: WorkshopTopic | null;
  initialSourcePage?: string | null;
  initialOutcome?: string | null;
  initialWebsiteUrl?: string | null;
  initialEmail?: string | null;
  fromAssessment?: boolean;
  fromFoundingOffer?: boolean;
  visibilityReview?: boolean;
  conversionReview?: {
    entry: ReturnType<typeof conversionEntry>;
    placement?: ConversionPlacement;
  };
  initialQuickMode?: boolean;
  preserveQuickIntent?: boolean;
  requireQuickCompany?: boolean;
};

const intentOptions: {
  value: ConsultationIntent;
  icon: typeof Briefcase;
  titleKey:
    | "intentPlatform"
    | "intentAiSupport"
    | "intentVisibility"
    | "intentSecurity"
    | "intentConsulting"
    | "intentUnsure";
  descKey:
    | "intentPlatformDesc"
    | "intentAiSupportDesc"
    | "intentVisibilityDesc"
    | "intentSecurityDesc"
    | "intentConsultingDesc"
    | "intentUnsureDesc";
}[] = [
  {
    value: "visibility",
    icon: SearchCheck,
    titleKey: "intentVisibility",
    descKey: "intentVisibilityDesc",
  },
  {
    value: "platform",
    icon: Layers,
    titleKey: "intentPlatform",
    descKey: "intentPlatformDesc",
  },
  {
    value: "ai-support",
    icon: Sparkles,
    titleKey: "intentAiSupport",
    descKey: "intentAiSupportDesc",
  },
  {
    value: "security",
    icon: ShieldCheck,
    titleKey: "intentSecurity",
    descKey: "intentSecurityDesc",
  },
  {
    value: "consulting",
    icon: Briefcase,
    titleKey: "intentConsulting",
    descKey: "intentConsultingDesc",
  },
  {
    value: "unsure",
    icon: HelpCircle,
    titleKey: "intentUnsure",
    descKey: "intentUnsureDesc",
  },
];

type IntentTileId =
  | "visibility"
  | "platform"
  | "ai-support"
  | "security"
  | "consulting"
  | "unsure";

const intentAccents: Record<
  IntentTileId,
  { well: string; wellSelected: string; tileSelected: string }
> = {
  visibility: {
    well: "bg-cyan-100 text-cyan-800",
    wellSelected: "bg-cyan-600 text-white",
    tileSelected:
      "border-cyan-600 bg-cyan-50 shadow-md shadow-cyan-500/20 ring-2 ring-cyan-600/25",
  },
  platform: {
    well: "bg-sky-100 text-sky-800",
    wellSelected: "bg-sky-700 text-white",
    tileSelected:
      "border-sky-700 bg-sky-50 shadow-md shadow-sky-500/20 ring-2 ring-sky-700/25",
  },
  "ai-support": {
    well: "bg-brand-gold/25 text-brand-gold-dark",
    wellSelected: "bg-brand-gold text-slate-950",
    tileSelected:
      "border-brand-gold bg-brand-gold/10 shadow-md shadow-brand-gold/25 ring-2 ring-brand-gold/35",
  },
  security: {
    well: "bg-teal-100 text-teal-800",
    wellSelected: "bg-teal-700 text-white",
    tileSelected:
      "border-teal-700 bg-teal-50 shadow-md shadow-teal-500/20 ring-2 ring-teal-700/25",
  },
  consulting: {
    well: "bg-primary/15 text-primary-dark",
    wellSelected: "bg-primary-dark text-white",
    tileSelected:
      "border-primary-dark bg-primary/[0.08] shadow-md shadow-primary/20 ring-2 ring-primary-dark/25",
  },
  unsure: {
    well: "bg-slate-100 text-slate-600",
    wellSelected: "bg-slate-700 text-white",
    tileSelected:
      "border-slate-600 bg-slate-50 shadow-md shadow-slate-400/20 ring-2 ring-slate-500/25",
  },
};

function goalPlaceholderKey(intent: ConsultationIntent | ""): string {
  switch (intent) {
    case "website":
      return "goalPlaceholderWebsite";
    case "platform":
      return "goalPlaceholderPlatform";
    case "automation":
      return "goalPlaceholderAutomation";
    case "ai-support":
      return "goalPlaceholderAi";
    case "digital-events":
      return "goalPlaceholderEvents";
    case "workshop":
      return "goalPlaceholderWorkshop";
    default:
      return "goalPlaceholder";
  }
}

function goalExampleKey(intent: ConsultationIntent | ""): string {
  switch (intent) {
    case "website":
      return "goalExampleWebsite";
    case "platform":
      return "goalExamplePlatform";
    case "automation":
      return "goalExampleAutomation";
    case "ai-support":
      return "goalExampleAi";
    case "digital-events":
      return "goalExampleEvents";
    case "workshop":
      return "goalExampleWorkshop";
    default:
      return "goalExample";
  }
}

function computeInitialStep(
  initialIntent: ConsultationIntent | null,
  initialFocus: ConsultingFocus | null,
  initialGoal: string | null,
  subFields: {
    websiteGoal: string;
    platformType: string;
    automationGoal: string;
    aiGoal: string;
    eventGoal: string;
    workshopTopic: string;
    consultingFocus: string;
  },
): number {
  if (!initialIntent) return 1;
  if (initialIntent === "consulting" && !initialFocus) return 2;
  const hasSub = hasIntentSubSelection(initialIntent, {
    consultingFocus: subFields.consultingFocus || initialFocus || undefined,
    websiteGoal: subFields.websiteGoal || undefined,
    platformType: subFields.platformType || undefined,
    automationGoal: subFields.automationGoal || undefined,
    aiGoal: subFields.aiGoal || undefined,
    eventGoal: subFields.eventGoal || undefined,
    workshopTopic: subFields.workshopTopic || undefined,
  });
  if (initialGoal && initialGoal.trim().length >= 5 && hasSub) return 3;
  return 2;
}

export default function ConsultationRequestForm({
  initialIntent = null,
  initialFocus = null,
  initialGoal = null,
  estimateGoal = null,
  askRoallaHandoffId = null,
  initialReference = null,
  initialReferenceLabel = null,
  initialReferenceImage = null,
  initialWebsiteGoal = null,
  initialPlatformType = null,
  initialAutomationGoal = null,
  initialAiGoal = null,
  initialEventGoal = null,
  initialWorkshopTopic = null,
  initialSourcePage = null,
  initialOutcome = null,
  initialWebsiteUrl = null,
  initialEmail = null,
  fromAssessment = false,
  fromFoundingOffer = false,
  visibilityReview = false,
  conversionReview,
  initialQuickMode = false,
  preserveQuickIntent = false,
  requireQuickCompany = preserveQuickIntent,
}: ConsultationRequestFormProps) {
  const t = useTranslations("consultationRequest");
  const locale = useLocale();
  const reviewCopy = conversionReview ? conversionReviewCopy[locale === "fr" ? "fr" : "en"] : null;
  const reviewStarted = useRef(false);
  const inquiryStarted = useRef(false);
  const reviewAnalytics = conversionReview ? { offer: CONVERSION_OFFER, locale, ...conversionReview } : null;
  const trackReviewStart = () => {
    if (!reviewAnalytics || reviewStarted.current) return;
    reviewStarted.current = true;
    trackAnalyticsEvent("conversion_review_form_start", reviewAnalytics);
  };
  const [submittedIntent, setSubmittedIntent] = useState<
    ConsultationIntent | ""
  >("");
  const [discoveryUrl, setDiscoveryUrl] = useState<string | null>(null);
  const [sourcePage, setSourcePage] = useState(initialSourcePage ?? "");

  const initialSubFields = {
    websiteGoal: initialWebsiteGoal ?? "",
    platformType: initialPlatformType ?? "",
    automationGoal: initialAutomationGoal ?? "",
    aiGoal: initialAiGoal ?? "",
    eventGoal: initialEventGoal ?? "",
    workshopTopic: initialWorkshopTopic ?? "",
    consultingFocus: initialFocus ?? "",
  };

  const startInDigitalLight =
    !initialQuickMode && !conversionReview &&
    shouldUseDigitalDiscoveryFunnel(initialIntent) &&
    !fromAssessment &&
    !fromFoundingOffer &&
    !initialReference;

  const initialStep = startInDigitalLight
    ? 1
    : computeInitialStep(
        initialIntent,
        initialFocus,
        initialGoal,
        initialSubFields,
      );
  const skippedStep2Defaults =
    !startInDigitalLight && initialStep === 3
      ? resolveSkippedStep2Defaults(
          initialIntent,
          {
            timeline: "",
            websiteGoal: initialSubFields.websiteGoal,
            hasExistingSite: "",
          },
          { foundingOffer: fromFoundingOffer },
        )
      : {};

  const [step, setStep] = useState(() => initialStep);
  const [quickMode, setQuickMode] = useState(initialQuickMode || Boolean(conversionReview));
  const [digitalLightMode, setDigitalLightMode] = useState(startInDigitalLight);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [monitoringInterest, setMonitoringInterest] = useState(false);
  const [form, setForm] = useState<FormState>({
    ...initialState,
    intent: initialIntent ?? "",
    consultingFocus: initialFocus ?? "",
    goal: visibilityReview ? "" : initialGoal ?? "",
    websiteGoal: initialWebsiteGoal ?? "",
    platformType: initialPlatformType ?? "",
    automationGoal: initialAutomationGoal ?? "",
    aiGoal: initialAiGoal ?? "",
    eventGoal: initialEventGoal ?? "",
    workshopTopic: initialWorkshopTopic ?? "",
    currentSiteUrl: initialWebsiteUrl ?? "",
    email: initialEmail ?? "",
    ...skippedStep2Defaults,
  });
  const hasEstimate = Boolean(estimateGoal?.trim());
  const [profileRestored, setProfileRestored] = useState(false);

  useEffect(() => {
    const profile = readContactProfile();
    if (!profile) return;
    setForm((current) => {
      if (current.name.trim() || current.email.trim()) return current;
      return {
        ...current,
        name: profile.name,
        email: profile.email,
        company: current.company || profile.company || "",
        phone: current.phone || profile.phone || "",
      };
    });
    setProfileRestored(true);
  }, []);

  const forgetProfile = () => {
    clearContactProfile();
    setProfileRestored(false);
    setForm((current) => ({ ...current, name: "", email: "", company: "", phone: "" }));
  };

  const profileNotice = profileRestored ? (
    <p className="text-xs text-slate-600">
      {t("profileRestored", { name: form.name || "" })}{" "}
      <button
        type="button"
        onClick={forgetProfile}
        className="font-semibold text-primary-dark underline underline-offset-2 hover:text-primary"
      >
        {t("profileClear")}
      </button>
    </p>
  ) : null;

  useEffect(() => {
    if (!askRoallaHandoffId) return;
    const goal = takeGuideHandoff(askRoallaHandoffId);
    if (goal === null) return;
    setQuickMode(true);
    setDigitalLightMode(false);
    setSourcePage(initialSourcePage ?? "");
    setForm((current) => ({ ...current, goal, intent: "unsure" }));
  }, [askRoallaHandoffId, initialSourcePage]);

  const trackInquiryStart = () => {
    if (inquiryStarted.current) return;
    inquiryStarted.current = true;
    const menu = readMenuChoice();
    trackAnalyticsEvent("consultation_request_started", {
      header_choice: menu?.service,
      header_location: menu?.location,
      locale,
      journey: quickMode
        ? "outcome_only"
        : digitalLightMode
          ? "digital_light"
          : visibilityReview
            ? "visibility_review"
            : conversionReview
              ? "conversion_review"
              : "guided",
      source: sourcePage || initialSourcePage || "contact",
      outcome: initialOutcome ?? undefined,
      intent: initialIntent ?? undefined,
    });
  };

  const isConversionReview = Boolean(conversionReview);
  const [reviewGoalReady, setReviewGoalReady] = useState(!isConversionReview);
  useEffect(() => {
    if (!isConversionReview) return;
    try {
      const raw = sessionStorage.getItem(CONVERSION_GOAL_HANDOFF_KEY);
      if (!raw) return;
      sessionStorage.removeItem(CONVERSION_GOAL_HANDOFF_KEY);
      const { destination, expires, goal } = JSON.parse(raw);
      const { pathname, search, hash } = window.location;
      if (destination === pathname + search + hash && expires > Date.now() && typeof goal === "string") {
        setForm((current) => ({ ...current, goal }));
      }
    } catch {
      // The localized default remains available when storage is disabled.
    } finally {
      setReviewGoalReady(true);
    }
  }, [isConversionReview]);

  useEffect(() => {
    if (!isConversionReview || submitted || form.goal === initialGoal) return;
    const preserveGoal = (event: Event) => {
      try {
        sessionStorage.setItem(CONVERSION_GOAL_HANDOFF_KEY, JSON.stringify({
          destination: (event as CustomEvent<string>).detail,
          expires: Date.now() + 60_000,
          goal: form.goal,
        }));
      } catch {
        // Switching languages still preserves the offer and attribution in the URL.
      }
    };
    window.addEventListener(LOCALE_SWITCH_EVENT, preserveGoal);
    return () => window.removeEventListener(LOCALE_SWITCH_EVENT, preserveGoal);
  }, [isConversionReview, submitted, form.goal, initialGoal]);

  const visibilityReport = visibilityReview ? initialGoal?.trim() ?? "" : "";
  const fromCommsBrief =
    (sourcePage || initialSourcePage || "").includes("communications-value-brief") &&
    Boolean(form.goal.trim());
  const fromTechBrief =
    (sourcePage || initialSourcePage || "").includes("technology-decision-brief") &&
    Boolean(form.goal.trim());
  const fromAttachedBrief = fromCommsBrief || fromTechBrief;
  const attachedBriefTitle = fromCommsBrief
    ? t("commsBriefAttached")
    : fromTechBrief
      ? t("techBriefAttached")
      : "";
  const attachedBriefHint = fromCommsBrief
    ? t("commsBriefAttachedHint")
    : fromTechBrief
      ? t("techBriefAttachedHint")
      : "";

  useEffect(() => {
    if (!visibilityReview) return;
    trackAnalyticsEvent("visibility_review_started", {
      source: initialSourcePage ?? undefined,
    });
  }, [initialSourcePage, visibilityReview]);

  useEffect(() => {
    if (initialSourcePage) return;
    if (typeof document !== "undefined" && document.referrer) {
      try {
        const ref = new URL(document.referrer);
        if (ref.origin !== window.location.origin) return;
        setSourcePage(`${ref.pathname}${ref.search}`);
      } catch {
        // ignore invalid referrer
      }
    }
  }, [initialSourcePage]);

  const update = (patch: Partial<FormState>) =>
    setForm((prev) => ({ ...prev, ...patch }));

  const stepTimeHint =
    step === 1
      ? t("stepTimeHint1")
      : step === 2
        ? t("stepTimeHint2")
        : t("stepTimeHint3");

  const [attempted, setAttempted] = useState(false);

  useEffect(() => {
    setAttempted(false);
  }, [step, quickMode, digitalLightMode]);

  const missingFields = useMemo(() => {
    const email = form.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const contactGaps = (requireCompany = true): MissingField[] => {
      const gaps: MissingField[] = [];
      if (!form.name.trim()) gaps.push({ id: "field-name", label: t("gapName") });
      if (requireCompany && !form.company.trim())
        gaps.push({ id: "field-company", label: t("gapCompany") });
      if (!email) gaps.push({ id: "field-email", label: t("gapEmail") });
      else if (!emailValid)
        gaps.push({ id: "field-email", label: t("gapEmailInvalid") });
      return gaps;
    };

    if (digitalLightMode) {
      const gaps: MissingField[] = [];
      if (!form.intent)
        gaps.push({ id: "field-intent", label: t("gapServiceType") });
      gaps.push(...contactGaps());
      if (!hasEstimate && form.goal.trim().length < 5) gaps.push({ id: "field-goal", label: t("gapGoal") });
      if (!form.timeline) gaps.push({ id: "field-timeline", label: t("gapTimeline") });
      return gaps;
    }

    if (quickMode) {
      const gaps: MissingField[] = [];
      if (!hasEstimate && form.goal.trim().length < 5) {
        gaps.push({ id: "field-goal", label: t("gapQuickMessage") });
      }
      gaps.push(...contactGaps(requireQuickCompany));
      if (!form.timeline) gaps.push({ id: "field-timeline", label: t("gapTimeline") });
      return gaps;
    }

    if (step === 1) {
      return form.intent
        ? []
        : [{ id: "field-intent", label: t("gapIntent") }];
    }

    if (step === 2) {
      const gaps: MissingField[] = [];
      if (form.intent === "consulting" && !form.consultingFocus) {
        gaps.push({ id: "field-consulting-focus", label: t("gapConsultingFocus") });
      }
      if (form.intent === "website" && !form.websiteGoal) {
        gaps.push({ id: "field-website-goal", label: t("gapWebsiteGoal") });
      }
      if (
        form.intent === "website" &&
        form.websiteGoal &&
        websiteGoalRequiresExistingSite(form.websiteGoal) &&
        !form.hasExistingSite
      ) {
        gaps.push({ id: "field-existing-site", label: t("gapExistingSite") });
      }
      if (form.intent === "platform" && !form.platformType) {
        gaps.push({ id: "field-platform", label: t("gapPlatform") });
      }
      if (form.intent === "automation" && !form.automationGoal) {
        gaps.push({ id: "field-automation", label: t("gapAutomation") });
      }
      if (form.intent === "ai-support" && !form.aiGoal) {
        gaps.push({ id: "field-ai", label: t("gapAi") });
      }
      if (form.intent === "digital-events" && !form.eventGoal) {
        gaps.push({ id: "field-event", label: t("gapEvent") });
      }
      if (form.intent === "workshop" && !form.workshopTopic) {
        gaps.push({ id: "field-workshop", label: t("gapWorkshop") });
      }
      if (!hasEstimate && form.goal.trim().length < 5) {
        gaps.push({ id: "field-goal", label: t("gapGoal") });
      }
      if (!form.timeline) {
        gaps.push({ id: "field-timeline", label: t("gapTimeline") });
      }
      return gaps;
    }

    return contactGaps();
  }, [digitalLightMode, form, hasEstimate, requireQuickCompany, quickMode, step, t]);

  const missingIds = useMemo(
    () => new Set(missingFields.map((field) => field.id)),
    [missingFields],
  );
  const fieldInvalid = (id: string) => attempted && missingIds.has(id);
  const controlClass = (id: string, extra = "") =>
    `${fieldInvalid(id) ? invalidInputClass : inputClass}${extra ? ` ${extra}` : ""}`;

  const canContinueStep1 = step !== 1 || missingFields.length === 0;
  const canContinueStep2 = step !== 2 || missingFields.length === 0;
  const canSubmit = missingFields.length === 0;
  const useLightSubmit = digitalLightMode || quickMode;

  const revealMissing = () => {
    setAttempted(true);
    const first = missingFields[0];
    if (!first) return;
    window.setTimeout(() => focusInquiryField(first.id), 0);
  };

  const showMissingNotice =
    missingFields.length > 0 &&
    (attempted || digitalLightMode || quickMode || step > 1);
  const missingLead =
    digitalLightMode || quickMode || step === 3
      ? t("missingBeforeSendLead")
      : t("missingBeforeContinueLead");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    trackReviewStart();
    if (!digitalLightMode && !quickMode && step < 3) {
      const ready = step === 1 ? canContinueStep1 : canContinueStep2;
      if (ready) {
        setAttempted(false);
        setStep((current) => current + 1);
      } else {
        revealMissing();
      }
      return;
    }
    if (!canSubmit) {
      revealMissing();
      return;
    }

    const submitIntent: ConsultationIntent = quickMode
      ? form.intent && (
          shouldUseDigitalDiscoveryFunnel(form.intent) ||
          (preserveQuickIntent && (form.intent === "security" || (form.intent === "consulting" && form.consultingFocus)))
        )
        ? (form.intent as ConsultationIntent)
        : "unsure"
      : (form.intent as ConsultationIntent);
    if (!quickMode && !form.intent) return;
    if (digitalLightMode && !form.intent) return;

    const submitLightMode = useLightSubmit && submitIntent !== "consulting";
    setSubmitting(true);
    setSubmissionError("");
    try {
      const submittedGoal = visibilityReview
        ? [
            visibilityReport ||
              `${t("visibilityReviewFallbackGoal")} ${form.currentSiteUrl}`.trim(),
            form.goal.trim()
              ? `${t("visibilityReviewUserNotePrefix")}: ${form.goal.trim()}`
              : "",
            monitoringInterest ? t("visibilityReviewMonitoringGoal") : "",
          ]
            .filter(Boolean)
            .join("\n")
        : hasEstimate
          ? form.goal.trim() || estimateGoal!.trim()
          : form.goal;
      const menu = readMenuChoice();
      const engagement = buildEngagementForSubmit();
      const res = await fetch("/api/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: submitIntent,
          goal: submittedGoal,
          timeline: form.timeline,
          lightMode: submitLightMode || undefined,
          consultingFocus: submitLightMode
            ? undefined
            : form.consultingFocus || undefined,
          websiteGoal: useLightSubmit
            ? undefined
            : form.websiteGoal || undefined,
          hasExistingSite: useLightSubmit
            ? undefined
            : form.hasExistingSite || undefined,
          platformType: useLightSubmit
            ? undefined
            : form.platformType || undefined,
          automationGoal: useLightSubmit
            ? undefined
            : form.automationGoal || undefined,
          aiGoal: useLightSubmit ? undefined : form.aiGoal || undefined,
          eventGoal: useLightSubmit ? undefined : form.eventGoal || undefined,
          workshopTopic: useLightSubmit
            ? undefined
            : form.workshopTopic || undefined,
          currentSiteUrl:
            visibilityReview || !useLightSubmit
              ? form.currentSiteUrl || undefined
              : undefined,
          industry: useLightSubmit ? undefined : form.industry || undefined,
          primaryOutcome: useLightSubmit
            ? undefined
            : form.primaryOutcome || undefined,
          systemsToConnect: useLightSubmit
            ? undefined
            : form.systemsToConnect || undefined,
          userScale: useLightSubmit ? undefined : form.userScale || undefined,
          budgetBand: useLightSubmit ? undefined : form.budgetBand || undefined,
          portfolioReference: initialReference || undefined,
          sourcePage: menuInquirySource(sourcePage, menu) || undefined,
          name: form.name,
          email: form.email,
          company: form.company || undefined,
          phone: form.phone || undefined,
          marketingConsent: form.marketingConsent,
          locale,
          website: form.website,
          engagement,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const message = data.error || t("errorMessage");
        setSubmissionError(message);
        toast.error(message);
        return;
      }

      saveContactProfile({
        name: form.name,
        email: form.email,
        company: form.company,
        phone: form.phone,
      });
      setSubmittedIntent(submitIntent);
      setDiscoveryUrl(
        typeof data.discoveryUrl === "string" ? data.discoveryUrl : null,
      );
      setSubmitted(true);
      trackAnalyticsEvent("consultation_request_submitted", {
        ...(menu ? { header_choice: menu.service, header_location: menu.location, inquiry_reference: data.submissionId } : {}),
        intent: submitIntent,
        source: conversionReview ? CONVERSION_PATH : visibilityReview
          ? "visibility-review"
          : sourcePage || initialSourcePage || undefined,
        outcome: initialOutcome ?? undefined,
        monitoring_interest: visibilityReview ? monitoringInterest : undefined,
        ...(!reviewAnalytics ? {
          locale,
          journey: quickMode ? "outcome_only" : digitalLightMode ? "digital_light" : "guided",
        } : {}),
        ...reviewAnalytics,
      });
      clearMenuChoice();
      if (visibilityReview) {
        trackAnalyticsEvent("visibility_review_submitted", {
          source: initialSourcePage ?? undefined,
        });
      }
      if (new URLSearchParams((sourcePage || initialSourcePage || "").split("?")[1]).get("conversion_source") === "ask_roalla") {
        trackAnalyticsEvent("ask_roalla_inquiry_submitted", { locale });
      }
      toast.success(t("successMessage"));
    } catch {
      setSubmissionError(t("errorMessage"));
      toast.error(t("errorMessage"));
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const exploreHref =
      submittedIntent === "workshop"
        ? "/programs/workshops"
        : isDigitalIntent(submittedIntent) || submittedIntent === "unsure"
          ? "/services/digital"
          : "/services/business-advisory";
    const exploreLabel =
      submittedIntent === "workshop"
        ? t("successExploreWorkshops")
        : isDigitalIntent(submittedIntent) || submittedIntent === "unsure"
          ? t("successExploreDigital")
          : t("successExplore");

    return (
      <div role="status" aria-live="polite" className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-8 lg:p-12 text-center shadow-card">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark/10">
          <CheckCircle className="h-7 w-7 text-primary-dark" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-slate-900">
          {reviewCopy?.received ?? (visibilityReview ? t("visibilityReviewSuccessTitle") : t("successTitle"))}
        </h2>
        <p className="mt-3 text-slate-600 max-w-md mx-auto">
          {reviewCopy?.confirmation ?? (visibilityReview ? t("visibilityReviewSuccessMessage") : t("successMessage"))}
        </p>
        <p className="mt-4 text-sm text-slate-500 max-w-md mx-auto">
          {reviewCopy?.next ?? (visibilityReview ? t("visibilityReviewSuccessNext") : t("successNextSteps"))}
        </p>
        {reviewCopy && (
          <div className="mx-auto mt-5 max-w-md rounded-lg bg-slate-50 p-4 text-start">
            <p className="text-sm font-semibold text-slate-900">{reviewCopy.submittedGoalLabel}</p>
            <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700">{form.goal}</p>
          </div>
        )}
        {discoveryUrl && !visibilityReview && !conversionReview && (
          <p className="mt-5 text-sm text-slate-600 max-w-md mx-auto">
            <a
              href={discoveryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              {t("successStartBrief")}
            </a>
            <span className="text-slate-500"> — {t("successStartBriefHint")}</span>
          </p>
        )}
        <p className="mt-4 text-sm text-slate-500 max-w-md mx-auto">
          {t("successPhone")}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+12898385868"
            className="inline-flex items-center justify-center rounded-lg bg-primary-dark hover:bg-primary-darker text-white font-semibold px-6 py-3 text-sm shadow-md transition-colors"
          >
            {t("successCallCta")}
          </a>
          <Link href={exploreHref} className="link-action font-semibold">
            {exploreLabel}
            <ArrowRight className="ml-2 h-4 w-4 inline" />
          </Link>
          <Link
            href="/"
            className="text-slate-600 font-medium hover:text-primary-dark transition-colors"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-primary/25 bg-white shadow-card">
      <div className="h-1 bg-gradient-to-r from-brand-gold via-brand-gold-light to-primary" aria-hidden />
      <div className="border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-950 to-cyan-950 px-6 py-4">
        {!quickMode && !digitalLightMode && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-white">
                {t("stepLabel", { current: step, total: 3 })}
              </p>
              <p className="text-xs text-slate-300">{stepTimeHint}</p>
            </div>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${n <= step ? "bg-brand-gold" : "bg-white/10"}`}
                />
              ))}
            </div>
          </>
        )}
        {digitalLightMode && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-white">
              {visibilityReview ? t("visibilityReviewEyebrow") : t("digitalLightEyebrow")}
            </p>
            <p className="text-xs text-slate-300">{t("digitalLightTimeHint")}</p>
          </div>
        )}
        {quickMode && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-white">{reviewCopy?.title ?? t("quickInquiryToggle")}</p>
            <p className="text-xs text-slate-300">{t("digitalLightTimeHint")}</p>
          </div>
        )}
      </div>

      <form
        noValidate
        onFocusCapture={trackInquiryStart}
        onChange={() => {
          trackReviewStart();
          trackInquiryStart();
        }}
        onSubmit={handleSubmit}
        className="p-6 lg:p-8"
      >
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => update({ website: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden
        />

        {fromAttachedBrief ? (
          <div className="mb-5 rounded-xl border border-primary/20 bg-primary/[0.04] p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CheckCircle className="h-4 w-4 text-primary-dark" aria-hidden />
              {attachedBriefTitle}
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{form.goal}</p>
            <p className="mt-2 text-xs text-slate-500">{attachedBriefHint}</p>
          </div>
        ) : null}

        {digitalLightMode ? (
          <div key="digital-light" className="animate-fade-in space-y-5">
            <h2 className="text-xl font-serif font-bold text-slate-900">
              {visibilityReview ? t("visibilityReviewFormTitle") : t("digitalLightTitle")}
            </h2>
            <p className="text-sm text-slate-600">
              {visibilityReview ? t("visibilityReviewFormHint") : t("digitalLightHint")}
            </p>

            {visibilityReview ? (
              <div className="rounded-xl border border-primary/20 bg-primary/[0.04] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <CheckCircle className="h-4 w-4 text-primary-dark" aria-hidden />
                  {t("visibilityReviewAttached")}
                </p>
                {form.currentSiteUrl ? (
                  <p className="mt-2 break-all text-sm text-slate-600">{form.currentSiteUrl}</p>
                ) : null}
              </div>
            ) : (
            <Field label={t("serviceTypeLabel")} required fieldId="field-intent">
              <select
                id="field-intent"
                aria-invalid={fieldInvalid("field-intent") || undefined}
                value={form.intent}
                onChange={(e) => {
                  const next = e.target.value as ConsultationIntent | "";
                  if (next === "consulting" || next === "workshop") {
                    update({ intent: next });
                    setDigitalLightMode(false);
                    setQuickMode(false);
                    setStep(2);
                    return;
                  }
                  update({ intent: next });
                }}
                className={controlClass("field-intent")}
                required
              >
                <option value="">{t("selectPlaceholder")}</option>
                <option value="website">{t("intentWebsite")}</option>
                <option value="platform">{t("intentPlatform")}</option>
                <option value="visibility">{t("intentVisibility")}</option>
                <option value="automation">{t("intentAutomation")}</option>
                <option value="ai-support">{t("intentAiSupport")}</option>
                <option value="digital-events">{t("intentDigitalEvents")}</option>
                <option value="unsure">{t("intentUnsure")}</option>
              </select>
            </Field>
            )}

            {profileNotice}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label={t("nameLabel")} required fieldId="field-name">
                <input
                  id="field-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update({ name: e.target.value })}
                  className={controlClass("field-name")}
                  autoComplete="name"
                  aria-invalid={fieldInvalid("field-name") || undefined}
                  required
                />
              </Field>
              <Field label={t("emailLabel")} required hint={t("emailHint")} fieldId="field-email">
                <input
                  id="field-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update({ email: e.target.value })}
                  className={controlClass("field-email")}
                  autoComplete="email"
                  aria-invalid={fieldInvalid("field-email") || undefined}
                  required
                />
              </Field>
              <Field label={t("companyLabel")} required fieldId="field-company">
                <input
                  id="field-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => update({ company: e.target.value })}
                  className={controlClass("field-company")}
                  autoComplete="organization"
                  aria-invalid={fieldInvalid("field-company") || undefined}
                  required
                />
              </Field>
            </div>

            <Field
              label={visibilityReview ? t("visibilityReviewNoteLabel") : hasEstimate ? t("estimateNoteLabel") : t("digitalLightNoteLabel")}
              required={!hasEstimate}
              fieldId="field-goal"
            >
              <textarea
                id="field-goal"
                value={form.goal}
                onChange={(e) => update({ goal: e.target.value })}
                rows={hasEstimate ? 3 : 2}
                placeholder={visibilityReview ? t("visibilityReviewNotePlaceholder") : hasEstimate ? t("estimateNotePlaceholder") : t("digitalLightNotePlaceholder")}
                className={controlClass("field-goal", "resize-y min-h-[72px]")}
                aria-invalid={fieldInvalid("field-goal") || undefined}
                required={!hasEstimate}
                minLength={hasEstimate ? undefined : 5}
                maxLength={hasEstimate ? 1000 : 280}
              />
              <p className="mt-1.5 text-xs text-slate-500">
                {visibilityReview ? t("visibilityReviewNoteHint") : hasEstimate ? t("estimateNoteHint") : t("digitalLightNoteHint")}
              </p>
            </Field>

            <Field label={t("timelineLabel")} required fieldId="field-timeline">
              <select id="field-timeline" value={form.timeline} onChange={(e) => update({ timeline: e.target.value })} className={controlClass("field-timeline")} aria-invalid={fieldInvalid("field-timeline") || undefined} required>
                <option value="">{t("selectPlaceholder")}</option>
                <option value="asap">{t("timelineAsap")}</option>
                <option value="1to3">{t("timeline1to3")}</option>
                <option value="3to6">{t("timeline3to6")}</option>
                <option value="exploring">{t("timelineExploring")}</option>
              </select>
            </Field>

            {visibilityReview ? (
              <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <input
                  type="checkbox"
                  checked={monitoringInterest}
                  onChange={(event) => setMonitoringInterest(event.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{t("visibilityReviewMonitoringLabel")}</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-600">{t("visibilityReviewMonitoringHint")}</span>
                </span>
              </label>
            ) : null}

            <p className="text-xs text-slate-500">{t("privacyNote")}</p>
            {!visibilityReview ? (
              <button
                type="button"
                onClick={() => {
                  setDigitalLightMode(false);
                  setQuickMode(false);
                  setStep(form.intent ? 2 : 1);
                }}
                className="text-sm text-primary-dark font-medium hover:underline"
              >
                {t("digitalLightMoreDetail")}
              </button>
            ) : null}
          </div>
        ) : quickMode ? (
          <div key="quick" className="animate-fade-in space-y-5">
            <h2 className="text-xl font-serif font-bold text-slate-900">
              {reviewCopy?.formTitle ?? t("step3Title")}
            </h2>
            <p className="text-sm text-slate-600">{reviewCopy?.formHint ?? t("quickInquiryHint")}</p>
            <Field label={reviewCopy?.goalLabel ?? (hasEstimate ? t("estimateNoteLabel") : t("quickInquiryMessageLabel"))} required={!hasEstimate} fieldId="field-goal">
              <textarea
                id="field-goal"
                readOnly={isConversionReview && !reviewGoalReady}
                value={form.goal}
                onChange={(e) => update({ goal: e.target.value })}
                rows={fromAssessment ? 8 : hasEstimate ? 3 : 4}
                placeholder={hasEstimate ? t("estimateNotePlaceholder") : t("quickInquiryMessagePlaceholder")}
                className={controlClass("field-goal", "resize-y min-h-[112px]")}
                aria-invalid={fieldInvalid("field-goal") || undefined}
                required={!hasEstimate}
                minLength={hasEstimate ? undefined : 5}
              />
              {hasEstimate ? <p className="mt-1.5 text-xs text-slate-500">{t("estimateNoteHint")}</p> : null}
            </Field>
            {profileNotice}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label={t("nameLabel")} required fieldId="field-name">
                <input
                  id="field-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update({ name: e.target.value })}
                  className={controlClass("field-name")}
                  autoComplete="name"
                  aria-invalid={fieldInvalid("field-name") || undefined}
                  required
                />
              </Field>
              <Field label={t("emailLabel")} required hint={t("emailHint")} fieldId="field-email">
                <input
                  id="field-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update({ email: e.target.value })}
                  className={controlClass("field-email")}
                  autoComplete="email"
                  aria-invalid={fieldInvalid("field-email") || undefined}
                  required
                />
              </Field>
              <Field label={t(requireQuickCompany ? "companyLabel" : "companyOptionalLabel")} required={requireQuickCompany} fieldId="field-company">
                <input id="field-company" required={preserveQuickIntent} type="text" value={form.company} onChange={(e) => update({ company: e.target.value })} className={controlClass("field-company")} autoComplete="organization" />
              </Field>
            </div>
            <Field label={t("timelineLabel")} required fieldId="field-timeline">
              <select id="field-timeline" value={form.timeline} onChange={(e) => update({ timeline: e.target.value })} className={controlClass("field-timeline")} aria-invalid={fieldInvalid("field-timeline") || undefined} required>
                <option value="">{t("selectPlaceholder")}</option><option value="asap">{t("timelineAsap")}</option><option value="1to3">{t("timeline1to3")}</option><option value="3to6">{t("timeline3to6")}</option><option value="exploring">{t("timelineExploring")}</option>
              </select>
            </Field>
            <p className="text-xs text-slate-500">{t("privacyNote")}</p>
            {!reviewCopy && !preserveQuickIntent && <button
              type="button"
              onClick={() => setQuickMode(false)}
              className="text-sm text-primary-dark font-medium hover:underline"
            >
              {t("back")}
            </button>}
          </div>
        ) : (
          <>
            {step === 1 && (
              <div key="step1" className="animate-fade-in">
                <h2 className="text-xl font-serif font-bold text-slate-900">
                  {t("step1Title")}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{t("step1Hint")}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {t("step1TimeEstimate")}
                </p>
                <div className="mt-4 mb-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMode(true);
                      setDigitalLightMode(false);
                    }}
                    className="text-sm text-primary-dark font-medium hover:underline"
                  >
                    {t("quickInquiryToggle")}
                  </button>
                </div>
                <div
                  id="field-intent"
                  data-inquiry-field="field-intent"
                  className={`mt-4 grid scroll-mt-28 sm:grid-cols-2 gap-3 ${
                    fieldInvalid("field-intent")
                      ? "rounded-xl ring-2 ring-red-400 ring-offset-2"
                      : ""
                  }`}
                >
                  {intentOptions.map((option) => {
                    const Icon = option.icon;
                    const selected = form.intent === option.value;
                    const accent = intentAccents[option.value as IntentTileId];
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          update({
                            intent: option.value,
                            consultingFocus:
                              option.value === "consulting"
                                ? form.consultingFocus
                                : "",
                            websiteGoal:
                              option.value === "website"
                                ? form.websiteGoal
                                : "",
                            platformType:
                              option.value === "platform"
                                ? form.platformType
                                : "",
                            automationGoal:
                              option.value === "automation"
                                ? form.automationGoal
                                : "",
                            aiGoal:
                              option.value === "ai-support" ? form.aiGoal : "",
                            eventGoal:
                              option.value === "digital-events"
                                ? form.eventGoal
                                : "",
                            workshopTopic:
                              option.value === "workshop"
                                ? form.workshopTopic
                                : "",
                            hasExistingSite:
                              option.value === "website"
                                ? form.hasExistingSite
                                : "",
                          });
                          if (shouldUseDigitalDiscoveryFunnel(option.value)) {
                            setDigitalLightMode(true);
                            setQuickMode(false);
                            setStep(1);
                          } else {
                            setDigitalLightMode(false);
                            setStep(2);
                          }
                        }}
                        className={`text-left rounded-xl border p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30 hover:ring-2 hover:ring-primary/35 hover:border-primary/50 hover:bg-white ${
                          selected
                            ? accent.tileSelected
                            : "border-slate-200 bg-white shadow-sm"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                              selected ? accent.wellSelected : accent.well
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {t(option.titleKey)}
                            </p>
                            <p className="mt-0.5 text-sm text-slate-600">
                              {t(option.descKey)}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div key="step2" className="animate-fade-in space-y-5">
                <h2 className="text-xl font-serif font-bold text-slate-900">
                  {t("step2Title")}
                </h2>
                {fromAssessment && (
                  <p className="rounded-lg border border-primary/20 bg-primary/[0.04] px-4 py-3 text-sm text-slate-700">
                    {t("assessmentPrefillNote")}
                  </p>
                )}
                {initialReference && initialReferenceLabel && (
                  <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/[0.04] px-4 py-3">
                    {initialReferenceImage && (
                      <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded border border-slate-200 bg-white">
                        <Image
                          src={initialReferenceImage}
                          alt=""
                          fill
                          className="object-cover object-top"
                          sizes="64px"
                        />
                      </div>
                    )}
                    <div className="text-sm text-slate-700">
                      <p className="font-medium text-slate-900">
                        {t("portfolioReferenceChip", {
                          project: initialReferenceLabel,
                        })}
                      </p>
                      {!fromAssessment && (
                        <p className="mt-0.5">{t("portfolioReferenceNote")}</p>
                      )}
                    </div>
                  </div>
                )}

                {form.intent === "consulting" && (
                  <Field label={t("consultingFocusLabel")} required fieldId="field-consulting-focus">
                    <select
                      id="field-consulting-focus"
                      aria-invalid={fieldInvalid("field-consulting-focus") || undefined}
                      value={form.consultingFocus}
                      onChange={(e) =>
                        update({ consultingFocus: e.target.value })
                      }
                      className={controlClass("field-consulting-focus")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="strategy">{t("focusStrategy")}</option>
                      <option value="operations">{t("focusOperations")}</option>
                      <option value="team">{t("focusTeam")}</option>
                      <option value="data">{t("focusData")}</option>
                      <option value="innovation">{t("focusInnovation")}</option>
                      <option value="technology">{t("focusTechnology")}</option>
                      <option value="other">{t("focusOther")}</option>
                    </select>
                  </Field>
                )}

                {form.intent === "website" && (
                  <>
                    <Field label={t("websiteGoalLabel")} required fieldId="field-website-goal">
                      <select
                        id="field-website-goal"
                        aria-invalid={fieldInvalid("field-website-goal") || undefined}
                        value={form.websiteGoal}
                        onChange={(e) => {
                          const websiteGoal = e.target.value;
                          update({
                            websiteGoal,
                            ...(websiteGoalRequiresExistingSite(websiteGoal)
                              ? {}
                              : { hasExistingSite: "", currentSiteUrl: "" }),
                          });
                        }}
                        className={controlClass("field-website-goal")}
                        required
                      >
                        <option value="">{t("selectPlaceholder")}</option>
                        <option value="new">{t("websiteGoalNew")}</option>
                        <option value="redesign">
                          {t("websiteGoalRedesign")}
                        </option>
                        <option value="conversion">
                          {t("websiteGoalConversion")}
                        </option>
                        <option value="landing-booking">
                          {t("websiteGoalLandingBooking")}
                        </option>
                        <option value="maintain">
                          {t("websiteGoalMaintain")}
                        </option>
                        <option value="bilingual">
                          {t("websiteGoalBilingual")}
                        </option>
                        <option value="ecommerce">
                          {t("websiteGoalEcommerce")}
                        </option>
                      </select>
                    </Field>
                    {websiteGoalRequiresExistingSite(form.websiteGoal) && (
                      <>
                        <div
                          id="field-existing-site"
                          data-inquiry-field="field-existing-site"
                          className={`scroll-mt-28 rounded-lg ${
                            fieldInvalid("field-existing-site")
                              ? "ring-2 ring-red-400 ring-offset-2"
                              : ""
                          }`}
                        >
                          <p
                            id="existing-site-label"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            {t("hasExistingSiteLabel")}
                            <span className="text-primary ml-0.5">*</span>
                          </p>
                          <div
                            className="flex gap-3"
                            role="group"
                            aria-labelledby="existing-site-label"
                            aria-invalid={fieldInvalid("field-existing-site") || undefined}
                          >
                            {(["yes", "no"] as const).map((value) => {
                              const selected = form.hasExistingSite === value;
                              return (
                                <button
                                  key={value}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    update({
                                      hasExistingSite: value,
                                      ...(value === "no"
                                        ? { currentSiteUrl: "" }
                                        : {}),
                                    })
                                  }
                                  className={`flex-1 rounded-lg border px-4 py-3 text-center text-sm font-medium transition-colors ${
                                    selected
                                      ? "border-primary bg-primary/5 text-primary"
                                      : "border-slate-200 text-slate-700 hover:border-primary/30"
                                  }`}
                                >
                                  {t(value === "yes" ? "yes" : "no")}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        {form.hasExistingSite === "yes" && (
                          <Field label={t("currentSiteUrlLabel")}>
                            <input
                              type="url"
                              value={form.currentSiteUrl}
                              onChange={(e) =>
                                update({ currentSiteUrl: e.target.value })
                              }
                              placeholder={t("currentSiteUrlPlaceholder")}
                              className={inputClass}
                            />
                          </Field>
                        )}
                      </>
                    )}
                  </>
                )}

                {form.intent === "platform" && (
                  <Field label={t("platformTypeLabel")} required fieldId="field-platform">
                    <select
                      id="field-platform"
                      aria-invalid={fieldInvalid("field-platform") || undefined}
                      value={form.platformType}
                      onChange={(e) => update({ platformType: e.target.value })}
                      className={controlClass("field-platform")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="internal">{t("platformInternal")}</option>
                      <option value="customer">{t("platformCustomer")}</option>
                      <option value="client-portal">
                        {t("platformClientPortal")}
                      </option>
                      <option value="marketplace">
                        {t("platformMarketplace")}
                      </option>
                      <option value="iot-dashboard">
                        {t("platformIotDashboard")}
                      </option>
                      <option value="ecommerce">
                        {t("platformEcommerce")}
                      </option>
                      <option value="other">{t("platformOther")}</option>
                    </select>
                  </Field>
                )}

                {form.intent === "automation" && (
                  <Field label={t("automationGoalLabel")} required fieldId="field-automation">
                    <select
                      id="field-automation"
                      aria-invalid={fieldInvalid("field-automation") || undefined}
                      value={form.automationGoal}
                      onChange={(e) =>
                        update({ automationGoal: e.target.value })
                      }
                      className={controlClass("field-automation")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="workflow">
                        {t("automationGoalWorkflow")}
                      </option>
                      <option value="integration">
                        {t("automationGoalIntegration")}
                      </option>
                      <option value="both">{t("automationGoalBoth")}</option>
                    </select>
                  </Field>
                )}

                {form.intent === "ai-support" && (
                  <Field label={t("aiGoalLabel")} required fieldId="field-ai">
                    <select
                      id="field-ai"
                      aria-invalid={fieldInvalid("field-ai") || undefined}
                      value={form.aiGoal}
                      onChange={(e) => update({ aiGoal: e.target.value })}
                      className={controlClass("field-ai")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="scoring">{t("aiGoalScoring")}</option>
                      <option value="content-workflow">
                        {t("aiGoalContentWorkflow")}
                      </option>
                      <option value="custom-model">
                        {t("aiGoalCustomModel")}
                      </option>
                      <option value="exploring">{t("aiGoalExploring")}</option>
                    </select>
                  </Field>
                )}

                {form.intent === "digital-events" && (
                  <Field label={t("eventGoalLabel")} required fieldId="field-event">
                    <select
                      id="field-event"
                      aria-invalid={fieldInvalid("field-event") || undefined}
                      value={form.eventGoal}
                      onChange={(e) => update({ eventGoal: e.target.value })}
                      className={controlClass("field-event")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="booth">{t("eventGoalBooth")}</option>
                      <option value="microsite">
                        {t("eventGoalMicrosite")}
                      </option>
                      <option value="event-app">
                        {t("eventGoalEventApp")}
                      </option>
                      <option value="activation">
                        {t("eventGoalActivation")}
                      </option>
                    </select>
                  </Field>
                )}

                {form.intent === "workshop" && (
                  <Field label={t("workshopTopicLabel")} required fieldId="field-workshop">
                    <select
                      id="field-workshop"
                      aria-invalid={fieldInvalid("field-workshop") || undefined}
                      value={form.workshopTopic}
                      onChange={(e) =>
                        update({ workshopTopic: e.target.value })
                      }
                      className={controlClass("field-workshop")}
                      required
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="focus-circle">
                        {t("workshopTopicFocusCircle")}
                      </option>
                      <option value="workload-conversation">
                        {t("workshopTopicWorkloadConversation")}
                      </option>
                      <option value="digital-calm">
                        {t("workshopTopicDigitalCalm")}
                      </option>
                      <option value="performance-review">
                        {t("workshopTopicPerformanceReview")}
                      </option>
                      <option value="decision-hour">
                        {t("workshopTopicDecisionHour")}
                      </option>
                      <option value="offer-page">
                        {t("workshopTopicOfferPage")}
                      </option>
                      <option value="first-offer">
                        {t("workshopTopicFirstOffer")}
                      </option>
                      <option value="branding">
                        {t("workshopTopicBranding")}
                      </option>
                      <option value="sales">{t("workshopTopicSales")}</option>
                      <option value="productivity">
                        {t("workshopTopicProductivity")}
                      </option>
                      <option value="ideation">
                        {t("workshopTopicIdeation")}
                      </option>
                      <option value="other">{t("workshopTopicOther")}</option>
                    </select>
                  </Field>
                )}

                {isDigitalIntent(form.intent) && (
                  <>
                    <Field label={t("industryLabel")}>
                      <select
                        value={form.industry}
                        onChange={(e) => update({ industry: e.target.value })}
                        className={inputClass}
                      >
                        <option value="">{t("selectPlaceholder")}</option>
                        <option value="fleet-logistics">
                          {t("industryFleet")}
                        </option>
                        <option value="sports-recreation">
                          {t("industrySports")}
                        </option>
                        <option value="events-trade-shows">
                          {t("industryEvents")}
                        </option>
                        <option value="education-training">
                          {t("industryEducation")}
                        </option>
                        <option value="professional-services">
                          {t("industryProfessional")}
                        </option>
                        <option value="business-platforms">
                          {t("industryPlatforms")}
                        </option>
                        <option value="other">{t("industryOther")}</option>
                      </select>
                    </Field>
                    <Field label={t("primaryOutcomeLabel")}>
                      <select
                        value={form.primaryOutcome}
                        onChange={(e) =>
                          update({ primaryOutcome: e.target.value })
                        }
                        className={inputClass}
                      >
                        <option value="">{t("selectPlaceholder")}</option>
                        <option value="leads">{t("outcomeLeads")}</option>
                        <option value="bookings">{t("outcomeBookings")}</option>
                        <option value="self-serve">
                          {t("outcomeSelfServe")}
                        </option>
                        <option value="operations">
                          {t("outcomeOperations")}
                        </option>
                        <option value="other">{t("outcomeOther")}</option>
                      </select>
                    </Field>
                  </>
                )}

                {(form.intent === "platform" ||
                  form.intent === "automation") && (
                  <Field label={t("systemsToConnectLabel")}>
                    <input
                      type="text"
                      value={form.systemsToConnect}
                      onChange={(e) =>
                        update({ systemsToConnect: e.target.value })
                      }
                      placeholder={t("systemsToConnectPlaceholder")}
                      className={inputClass}
                    />
                  </Field>
                )}

                {form.intent === "platform" && (
                  <Field label={t("userScaleLabel")}>
                    <select
                      value={form.userScale}
                      onChange={(e) => update({ userScale: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="under-50">{t("userScaleUnder50")}</option>
                      <option value="50-500">{t("userScale50to500")}</option>
                      <option value="500-plus">{t("userScale500Plus")}</option>
                      <option value="not-sure">{t("userScaleNotSure")}</option>
                    </select>
                  </Field>
                )}

                {isDigitalIntent(form.intent) && (
                  <Field label={t("budgetBandLabel")}>
                    <select
                      value={form.budgetBand}
                      onChange={(e) => update({ budgetBand: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">{t("selectPlaceholder")}</option>
                      <option value="under-15k">{t("budgetUnder15k")}</option>
                      <option value="15-50k">{t("budget15to50k")}</option>
                      <option value="50k-plus">{t("budget50kPlus")}</option>
                      <option value="not-sure">{t("budgetNotSure")}</option>
                    </select>
                  </Field>
                )}

                <Field label={hasEstimate ? t("estimateNoteLabel") : t("goalLabel")} required={!hasEstimate} fieldId="field-goal">
                  <textarea
                    id="field-goal"
                    value={form.goal}
                    onChange={(e) => update({ goal: e.target.value })}
                    rows={fromAttachedBrief ? 8 : 4}
                    placeholder={hasEstimate ? t("estimateNotePlaceholder") : t(goalPlaceholderKey(form.intent))}
                    className={controlClass("field-goal", "resize-y min-h-[112px]")}
                    aria-invalid={fieldInvalid("field-goal") || undefined}
                    required={!hasEstimate}
                    minLength={hasEstimate ? undefined : 5}
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    {hasEstimate ? t("estimateNoteHint") : fromAttachedBrief ? attachedBriefHint : t(goalExampleKey(form.intent))}
                  </p>
                  {!hasEstimate ? (
                    <p className="mt-0.5 text-xs text-slate-400">
                      {t("goalMinHint")}
                    </p>
                  ) : null}
                </Field>

                <Field label={t("timelineLabel")} required fieldId="field-timeline">
                  <select
                    id="field-timeline"
                    aria-invalid={fieldInvalid("field-timeline") || undefined}
                    value={form.timeline}
                    onChange={(e) => update({ timeline: e.target.value })}
                    className={controlClass("field-timeline")}
                    required
                  >
                    <option value="">{t("selectPlaceholder")}</option>
                    <option value="asap">{t("timelineAsap")}</option>
                    <option value="1to3">{t("timeline1to3")}</option>
                    <option value="3to6">{t("timeline3to6")}</option>
                    <option value="exploring">{t("timelineExploring")}</option>
                  </select>
                </Field>
              </div>
            )}

            {step === 3 && (
              <div key="step3" className="animate-fade-in space-y-5">
                <h2 className="text-xl font-serif font-bold text-slate-900">
                  {t("step3Title")}
                </h2>
                {profileNotice}
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label={t("nameLabel")} required fieldId="field-name">
                    <input
                      id="field-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => update({ name: e.target.value })}
                      className={controlClass("field-name")}
                      autoComplete="name"
                      aria-invalid={fieldInvalid("field-name") || undefined}
                      required
                    />
                  </Field>
                  <Field label={t("emailLabel")} required hint={t("emailHint")} fieldId="field-email">
                    <input
                      id="field-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update({ email: e.target.value })}
                      className={controlClass("field-email")}
                      autoComplete="email"
                      aria-invalid={fieldInvalid("field-email") || undefined}
                      required
                    />
                  </Field>
                  <Field label={t("companyLabel")} required fieldId="field-company">
                    <input
                      id="field-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => update({ company: e.target.value })}
                      className={controlClass("field-company")}
                      autoComplete="organization"
                      aria-invalid={fieldInvalid("field-company") || undefined}
                      required
                    />
                  </Field>
                  <Field label={t("phoneLabel")}>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update({ phone: e.target.value })}
                      className={inputClass}
                      autoComplete="tel"
                    />
                  </Field>
                </div>
                <p className="text-xs text-slate-500">{t("privacyNote")}</p>
              </div>
            )}
          </>
        )}

        <label className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <input type="checkbox" checked={form.marketingConsent} onChange={(e) => update({ marketingConsent: e.target.checked })} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
          <span><span className="block text-sm font-semibold text-slate-900">{t("marketingConsentLabel")}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{t("marketingConsentHint")}</span></span>
        </label>

        {submissionError ? <p role="alert" aria-live="assertive" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">{submissionError}</p> : null}

        {showMissingNotice && (
          <p
            id="missing-fields"
            className={`mt-6 text-sm ${attempted ? "text-red-700" : "text-slate-600"}`}
            role={attempted ? "alert" : "status"}
          >
            {missingLead}{" "}
            {missingFields.map((field, index) => (
              <React.Fragment key={field.id}>
                {index > 0 && " · "}
                <button
                  type="button"
                  className="font-medium underline underline-offset-2"
                  onClick={() => {
                    setAttempted(true);
                    focusInquiryField(field.id);
                  }}
                >
                  {field.label}
                </button>
              </React.Fragment>
            ))}
          </p>
        )}

        <div
          className={`${
            showMissingNotice ? "mt-4" : "mt-8"
          } flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3`}
        >
          {!quickMode && !digitalLightMode && step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center justify-center text-slate-600 font-medium hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("back")}
            </button>
          ) : (
            <span />
          )}

          {digitalLightMode || quickMode ? (
            <button
              type="submit"
              disabled={submitting}
              aria-describedby={showMissingNotice ? "missing-fields" : undefined}
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 shadow-md shadow-brand-gold/20 transition-colors hover:bg-brand-gold-light disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("submitting")}
                </>
              ) : (
                reviewCopy?.submit ?? (visibilityReview ? t("visibilityReviewSubmit") : t("submit"))
              )}
            </button>
          ) : step < 3 ? (
            <button
              type="button"
              aria-describedby={showMissingNotice ? "missing-fields" : undefined}
              onClick={() => {
                if ((step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2)) {
                  revealMissing();
                  return;
                }
                setAttempted(false);
                setStep((s) => s + 1);
              }}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("continue")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              aria-describedby={showMissingNotice ? "missing-fields" : undefined}
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 shadow-md shadow-brand-gold/20 transition-colors hover:bg-brand-gold-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("submitting")}
                </>
              ) : (
                t("submit")
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  hint,
  children,
  fieldId,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  fieldId?: string;
}) {
  return (
    <div
      data-inquiry-field={fieldId}
      className={fieldId ? "scroll-mt-28" : undefined}
    >
      <label className="block">
        <span className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
          {required && <span className="text-primary ml-0.5">*</span>}
        </span>
        {hint && (
          <span className="block text-xs text-slate-500 mb-1.5">{hint}</span>
        )}
        {children}
      </label>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors";

const invalidInputClass =
  "w-full rounded-lg border border-red-400 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-500 transition-colors";

type MissingField = { id: string; label: string };

function focusInquiryField(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const block = el.closest("[data-inquiry-field]") ?? el;
  block.scrollIntoView({ behavior: "smooth", block: "center" });
  const focusable =
    el instanceof HTMLInputElement ||
    el instanceof HTMLSelectElement ||
    el instanceof HTMLTextAreaElement ||
    el instanceof HTMLButtonElement
      ? el
      : el.querySelector("input, select, textarea, button");
  if (focusable instanceof HTMLElement) {
    focusable.focus({ preventScroll: true });
  }
}

export function resolveInitialIntent(
  intentParam: string | null,
  serviceParam: string | null,
  needParam?: string | null,
): ConsultationIntent | null {
  return (
    parseConsultationIntent(intentParam) ??
    intentFromServiceParam(serviceParam) ??
    intentFromNeedParam(needParam ?? null)
  );
}

export function resolveInitialFocus(
  focusParam: string | null,
): ConsultingFocus | null {
  return parseConsultingFocus(focusParam);
}

export function resolveInitialWebsiteGoal(
  needParam: string | null,
): WebsiteGoal | null {
  return parseWebsiteGoal(needParam);
}

export function resolveInitialPlatformType(
  needParam: string | null,
): PlatformType | null {
  if (needParam === "custom-platform") return null;
  return parsePlatformType(needParam);
}

export function resolveInitialAutomationGoal(
  needParam: string | null,
): AutomationGoal | null {
  return automationGoalFromNeedParam(needParam);
}

export function resolveInitialAiGoal(needParam: string | null): AiGoal | null {
  if (needParam === "ai-support") return null;
  return parseAiGoal(needParam);
}

export function resolveInitialEventGoal(
  needParam: string | null,
): EventGoal | null {
  return parseEventGoal(needParam);
}

export function resolveInitialWorkshopTopic(
  needParam: string | null,
  topicParam: string | null,
): WorkshopTopic | null {
  return parseWorkshopTopic(topicParam) ?? parseWorkshopTopic(needParam);
}
