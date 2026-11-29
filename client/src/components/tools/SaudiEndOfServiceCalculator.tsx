/**
 * Saudi End-of-Service Award (EOSA) Calculator — HRSD Labor Law Articles 84–88.
 *
 * Implements:
 * - Article 84: 0.5 month's last actual wage per year for the first 5 years,
 *   plus 1 full month's wage per year thereafter, pro-rated for partial years.
 * - Article 85: Voluntary resignation scaling (<2y: 0, 2-5y inclusive: 1/3,
 *   >5-<10y: 2/3, 10y+: 100%). The statute gives the third for service
 *   "not more than five years" and the two thirds for service "in excess of
 *   five", so leaving on the five-year anniversary stays in the third band.
 * - Article 87: Full award on force majeure, or female employee within 6 months
 *   of marriage or 3 months of childbirth.
 * - Article 80: Statutory dismissal for cause (0% award).
 * - Article 88: Settlement window (1 week on termination/expiry, 2 weeks on resignation).
 */
import { useMemo, useState } from "react";
import { Choice, DateField, Line, NumberField, Panel, ResultPanel, num } from "./fields";
import { serviceYears } from "@/lib/serviceYears";
import { article84Award, article85Factor } from "@/lib/saudiAward";

interface Props {
  language: "en" | "ar";
}

type LeavingReason = "termination" | "resignation" | "article87" | "article80";

const T = {
  en: {
    inputsTitle: "Employee & Wage",
    wage: "Last monthly wage",
    wageHint: "Actual monthly wage (basic + fixed allowances like housing & transport). Per Article 86, the contract may exclude variable commissions by agreement.",
    currency: "SAR",
    start: "Contract start date",
    end: "Last working day",
    reason: "Reason for ending service",
    reasons: {
      termination: "Termination (Art. 84)",
      resignation: "Resignation (Art. 85)",
      article87: "Art. 87 Exception",
      article80: "Art. 80 Dismissal",
    },
    reasonHints: {
      termination: "Employer termination, contract expiry, mutual agreement, or resignation under Art. 81: 100% of Article 84 award.",
      resignation: "Article 85: under 2 years = 0%, 2 to 5 years = 1/3, over 5 to under 10 years = 2/3, 10+ years = 100%.",
      article87: "Article 87: Force majeure, or female worker leaving within 6 months of marriage or 3 months of childbirth = 100%.",
      article80: "Article 80: Summary dismissal for statutory cause carries no end-of-service award.",
    },
    result: "Saudi End-of-Service Award",
    service: "Length of service",
    years: "years",
    firstFive: "First 5 years (0.5 mo/yr)",
    afterFive: "After 5 years (1.0 mo/yr)",
    baseAward: "Full Art. 84 award",
    appliedShare: "Applied share",
    payable: "Net payable award",
    months: "Equivalent to",
    monthsUnit: "months of wage",
    deadline: "Art. 88 settlement deadline",
    oneWeek: "Within 1 week",
    twoWeeks: "Within 2 weeks",
    noAwardNote: "Unpaid wages & leave balance still due",
    note: "Daily breakdown matches Saudi Labor Law pro-rata accrual using exact calendar anniversaries and the last actual wage.",
    invalid: "The last working day must be after the contract start date.",
  },
  ar: {
    inputsTitle: "بيانات الموظف والأجر",
    wage: "الأجر الشهري الفعلي الأخير",
    wageHint: "الأجر الفعلي (الأساسي + البدلات الثابتة كالسكن والمواصلات). وفق المادة 86 يجوز الاتفاق على استثناء العمولات المتغيرة.",
    currency: "ر.س",
    start: "تاريخ بداية العقد",
    end: "آخر يوم عمل",
    reason: "سبب انتهاء الخدمة",
    reasons: {
      termination: "إنهاء / انتهاء العقد (م 84)",
      resignation: "استقالة (م 85)",
      article87: "استثناء المادة 87",
      article80: "فصل (م 80)",
    },
    reasonHints: {
      termination: "إنهاء من صاحب العمل أو انتهاء عقد محدد أو اتفاق أو استقالة وفق المادة 81: 100% من مكافأة المادة 84.",
      resignation: "المادة 85: أقل من سنتين = لا شيء، من سنتين إلى 5 سنوات = الثلث، أكثر من 5 وأقل من 10 سنوات = الثلثان، 10 سنوات فأكثر = كامل المكافأة.",
      article87: "المادة 87: قوة قاهرة، أو استقالة العاملة خلال 6 أشهر من عقد الزواج أو 3 أشهر من الولادة = 100%.",
      article80: "المادة 80: الفسخ لأسباب المادة 80 لا يستحق مكافأة نهاية خدمة.",
    },
    result: "مكافأة نهاية الخدمة (نظام العمل السعودي)",
    service: "مدة الخدمة",
    years: "سنة",
    firstFive: "أول 5 سنوات (نصف شهر/سنة)",
    afterFive: "ما بعد 5 سنوات (شهر/سنة)",
    baseAward: "إجمالي مكافأة المادة 84",
    appliedShare: "النسبة المستحقة",
    payable: "صافي المكافأة المستحقة",
    months: "ما يعادل",
    monthsUnit: "شهرًا من الأجر",
    deadline: "مهلة السداد (المادة 88)",
    oneWeek: "خلال أسبوع واحد",
    twoWeeks: "خلال أسبوعين",
    noAwardNote: "تُصفّى بقية الأجور ورصيد الإجازات",
    note: "يُحتسب كسر السنة بالتناسب الفعلي وفق السنوات الميلادية الكاملة والأجر الفعلي الأخير.",
    invalid: "يجب أن يكون آخر يوم عمل بعد تاريخ بداية العقد.",
  },
};

function shareLabel(years: number, reason: LeavingReason, isArabic: boolean): { factor: number; label: string } {
  if (reason === "termination") return { factor: 1, label: isArabic ? "100% (المادة 84)" : "100% (Art. 84)" };
  if (reason === "article87") return { factor: 1, label: isArabic ? "100% (المادة 87)" : "100% (Art. 87)" };
  if (reason === "article80") return { factor: 0, label: isArabic ? "0% (المادة 80)" : "0% (Art. 80)" };

  const factor = article85Factor(years);
  if (factor === 0) return { factor, label: isArabic ? "0% (< سنتين — م 85)" : "0% (< 2 yrs — Art. 85)" };
  if (factor === 1) return { factor, label: isArabic ? "100% (10+ سنوات — م 85)" : "100% (10+ yrs — Art. 85)" };
  if (years <= 5) return { factor, label: isArabic ? "الثلث 1/3 (2–5 سنوات — م 85)" : "1/3 (2–5 yrs — Art. 85)" };
  return { factor, label: isArabic ? "الثلثان 2/3 (أكثر من 5 وأقل من 10 — م 85)" : "2/3 (>5–<10 yrs — Art. 85)" };
}

export default function SaudiEndOfServiceCalculator({ language }: Props) {
  const isArabic = language === "ar";
  const t = T[language];

  const [wage, setWage] = useState(10000);
  const [start, setStart] = useState("2019-01-01");
  const [end, setEnd] = useState(() => new Date().toLocaleDateString("en-CA"));
  const [reason, setReason] = useState<LeavingReason>("termination");

  const r = useMemo(() => {
    const years = serviceYears(start, end);
    if (years === null) return null;

    const cleanWage = Math.max(0, wage);
    const inBand1 = Math.min(years, 5);
    const inBand2 = Math.max(0, years - 5);

    const amount1 = inBand1 * 0.5 * cleanWage;
    const amount2 = inBand2 * cleanWage;
    const baseAward = article84Award(years, cleanWage);

    const share = shareLabel(years, reason, isArabic);
    const payable = baseAward * share.factor;
    const monthsEquivalent = cleanWage > 0 ? payable / cleanWage : 0;

    return {
      years,
      inBand1,
      inBand2,
      amount1,
      amount2,
      baseAward,
      share,
      payable,
      monthsEquivalent,
    };
  }, [wage, start, end, reason, isArabic]);

  const deadlineText =
    reason === "resignation" ? t.twoWeeks : reason === "article80" ? t.noAwardNote : t.oneWeek;

  return (
    <div className="grid lg:grid-cols-2 gap-6" dir={isArabic ? "rtl" : "ltr"}>
      <div className="space-y-5">
        <Panel title={t.inputsTitle}>
          <NumberField
            label={t.wage}
            value={wage}
            onChange={setWage}
            step={500}
            suffix={t.currency}
            hint={t.wageHint}
          />
          <DateField label={t.start} value={start} onChange={setStart} />
          <DateField label={t.end} value={end} onChange={setEnd} />
          <Choice
            label={t.reason}
            value={reason}
            onChange={setReason}
            hint={t.reasonHints[reason]}
            options={[
              { v: "termination", l: t.reasons.termination },
              { v: "resignation", l: t.reasons.resignation },
              { v: "article87", l: t.reasons.article87 },
              { v: "article80", l: t.reasons.article80 },
            ]}
          />
        </Panel>
      </div>

      <div className="space-y-5">
        {r === null ? (
          <div className="p-5 rounded-2xl border border-amber-500/40 bg-amber-500/5 text-sm">{t.invalid}</div>
        ) : (
          <ResultPanel kicker={t.result}>
            <dl className="space-y-2">
              <Line label={t.service} value={`${num(r.years, 2)} ${t.years}`} muted />
              <Line label={t.deadline} value={deadlineText} muted />
            </dl>

            <dl className="space-y-2 mt-4 pt-4 border-t border-border">
              <Line
                label={`${t.firstFive} (${num(r.inBand1, 2)})`}
                value={`${num(r.amount1)} ${t.currency}`}
              />
              <Line
                label={`${t.afterFive} (${num(r.inBand2, 2)})`}
                value={`${num(r.amount2)} ${t.currency}`}
              />
              <Line label={t.baseAward} value={`${num(r.baseAward)} ${t.currency}`} muted />
              <Line label={t.appliedShare} value={r.share.label} muted />
              <Line label={t.payable} value={`${num(r.payable)} ${t.currency}`} strong />
            </dl>

            <p className="text-xs text-muted-foreground mt-3">
              {t.months} <span className="ltr-text font-bold">{num(r.monthsEquivalent, 2)}</span> {t.monthsUnit}
            </p>
          </ResultPanel>
        )}

        <div className="p-5 rounded-xl border border-border bg-muted/30">
          <p className="text-xs text-muted-foreground leading-relaxed">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
