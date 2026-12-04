import { useTranslation } from "react-i18next";
import { evidence, initialExperts, type Evidence, type Expert } from "./model";

export const researchTypeValues = [
  "项目研究",
  "合约研究",
  "钱包研究",
  "Token 研究",
  "自定义研究",
] as const;
const researchTypes: Record<string, string> = {
  项目研究: "project",
  合约研究: "contract",
  钱包研究: "wallet",
  "Token 研究": "token",
  自定义研究: "custom",
};
const serviceTypes: Record<string, string> = {
  即时在线解读: "instant",
  预约解读: "scheduled",
  单项指标解释: "metric",
  合约风险复核: "contract",
  项目报告复核: "report",
  定制研究服务: "custom",
};
const fields: Record<string, string> = {
  智能合约: "smartContract",
  DeFi: "defi",
  链上数据: "onchain",
  Tokenomics: "tokenomics",
  项目研究: "project",
  安全审计: "security",
};
const kinds: Record<string, string> = { 事实: "fact", 推断: "inference", 数据缺失: "missing" };
const responses: Record<string, string> = {
  "约 5 分钟": "5",
  "约 8 分钟": "8",
  "约 10 分钟": "10",
  "约 12 分钟": "12",
  "约 15 分钟": "15",
  "约 20 分钟": "20",
};
const demoTextKeys: Record<string, string> = {
  "请帮我解释 Nova Protocol 的合约权限与持仓分布，区分事实与尚未确认的信息。":
    "data.order.requirement",
  "已复核原始报告：合约源码公开属于可验证的示例事实；升级权限治理和地址关联关系仍需补充证据，不能视为已确认风险。":
    "data.order.delivery",
  "补充证据：Demo 合约权限清单 v1.2，与原始报告独立保存。": "data.order.evidence",
  "解释清晰，帮助我理解了报告的局限。": "data.order.feedback",
  补充说明: "data.opinion.supplement",
  "同意 AI 结论": "data.opinion.agree",
  不同意见: "data.opinion.disagree",
  需要进一步核验: "data.opinion.verify",
};

export function formatDemoDate(value: string, language: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
  if (!match) return value;
  const [, year, month, day, hour, minute] = match;
  const hasTime = hour !== undefined && minute !== undefined;
  const date = new Date(
    Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour ?? 0), Number(minute ?? 0)),
  );
  return new Intl.DateTimeFormat(language, {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(hasTime ? { hour: "2-digit", minute: "2-digit", hour12: false } : {}),
    timeZone: "UTC",
  }).format(date);
}

export function useDemoI18n() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;
  const money = (value: number) =>
    new Intl.NumberFormat(language, {
      style: "currency",
      currency: "CNY",
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);
  return {
    t,
    language,
    researchType: (value: string) =>
      researchTypes[value] ? t(`data.researchType.${researchTypes[value]}`) : value,
    service: (value: string) =>
      serviceTypes[value] ? t(`data.service.${serviceTypes[value]}`) : value,
    evidenceItem: (item: Evidence): Evidence => ({
      ...item,
      title: t(`data.evidence.${item.id}.title`),
      source: t(`data.evidence.${item.id}.source`),
      updated: formatDemoDate(item.updated, language),
      description: t(`data.evidence.${item.id}.description`),
      kind: t(`data.kind.${kinds[item.kind] ?? "missing"}`) as Evidence["kind"],
    }),
    expertField: (expert: Expert) => t(`data.expertField.${fields[expert.field] ?? "project"}`),
    expertTitle: (expert: Expert) => t(`data.experts.${expert.id}.title`),
    expertBio: (expert: Expert) => {
      const original = initialExperts.find((item) => item.id === expert.id);
      return original?.bio === expert.bio ? t(`data.experts.${expert.id}.bio`) : expert.bio;
    },
    expertResponse: (expert: Expert) => {
      const minutes = responses[expert.response];
      return minutes ? t("data.responseMinutes", { minutes }) : expert.response;
    },
    subject: (value: string) =>
      value === "Nova Protocol · 示例钱包" ? t("data.novaWallet") : value,
    demoText: (value: string) => {
      const key = demoTextKeys[value];
      return key ? t(key) : value;
    },
    formatDate: (value: string) => formatDemoDate(value, language),
    money,
    number: (value: number) => new Intl.NumberFormat(language).format(value),
  };
}

export { evidence };
