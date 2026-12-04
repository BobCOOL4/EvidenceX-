export type EvidenceStatus = "verified" | "needs_attention" | "unconfirmed";
export type OrderStatus = "pending" | "accepted" | "active" | "review" | "completed" | "cancelled";
export type ReviewStatus = "pending" | "approved" | "materials" | "rejected";
export interface Evidence {
  id: string;
  title: string;
  source: string;
  updated: string;
  description: string;
  status: EvidenceStatus;
  kind: "事实" | "推断" | "数据缺失";
}
export interface Expert {
  id: string;
  name: string;
  english: string;
  field: string;
  title: string;
  bio: string;
  price: number;
  rating: number;
  count: number;
  response: string;
  online: boolean;
  review: ReviewStatus;
  avatar: number;
  services: string[];
}
export interface Research {
  id: string;
  subject: string;
  type: string;
  mode: "normal" | "pro";
  created: string;
  status: "completed";
}
export interface Order {
  id: string;
  expertId: string;
  subject: string;
  service: string;
  amount: number;
  commission: number;
  status: OrderStatus;
  created: string;
  requirement: string;
  delivery: string;
  evidence: string;
  opinion: string;
  rating: number;
  feedback: string;
}
export interface DemoState {
  experts: Expert[];
  research: Research[];
  orders: Order[];
  dailyLimit: number;
  schedule: string;
  servicePrice: number;
  profileName: string;
  profileBio: string;
}
export const evidence: Evidence[] = [
  {
    id: "ev1",
    title: "合约源码已公开",
    source: "模拟区块浏览器 · 合约源码",
    updated: "2026-12-04 10:30 UTC+8",
    description: "演示合约源码与部署字节码匹配。源码公开不等于已完成安全审计，也不保证不存在漏洞。",
    status: "verified",
    kind: "事实",
  },
  {
    id: "ev2",
    title: "合约升级权限需进一步核实",
    source: "模拟合约解析 · 权限函数",
    updated: "2026-12-04 10:32 UTC+8",
    description:
      "检测到演示代理合约的升级函数；管理员多签规则和实际控制主体尚未完成独立核验。需要补充权限治理证据。",
    status: "needs_attention",
    kind: "推断",
  },
  {
    id: "ev3",
    title: "持仓地址关联关系尚未确认",
    source: "模拟持仓快照 · 地址标签",
    updated: "2026-12-04 10:34 UTC+8",
    description:
      "部分演示地址存在相似交易行为，但不能据此确认属于同一主体。链上地址不等于真实身份，缺少标签也不代表风险。",
    status: "unconfirmed",
    kind: "推断",
  },
  {
    id: "ev4",
    title: "代币分配方案已公开",
    source: "模拟项目文档 · Tokenomics",
    updated: "2026-12-04 10:35 UTC+8",
    description:
      "Demo 文档提供了代币分配方案。这里展示的是虚构分配参数，不代表真实代币供给或市场价值。",
    status: "verified",
    kind: "事实",
  },
  {
    id: "ev5",
    title: "公开运营数据缺少独立验证",
    source: "模拟项目文档 · 协议运营",
    updated: "2026-12-04 10:36 UTC+8",
    description:
      "缺少可交叉验证的收入和费用来源，因此不展示推测数值。TVL、交易量、协议费用均暂无可验证数据。",
    status: "unconfirmed",
    kind: "数据缺失",
  },
];
export const services = [
  "即时在线解读",
  "预约解读",
  "单项指标解释",
  "合约风险复核",
  "项目报告复核",
  "定制研究服务",
];
export const initialExperts: Expert[] = [
  {
    id: "e1",
    name: "陈亦舟",
    english: "Ethan Chen",
    field: "智能合约",
    title: "智能合约研究顾问",
    bio: "专注 EVM 合约权限、代理架构与 DeFi 协议研究。以通俗的语言解释技术细节，帮助你理解证据与结论的边界。",
    price: 180,
    rating: 4.9,
    count: 128,
    response: "约 5 分钟",
    online: true,
    review: "approved",
    avatar: 0,
    services: ["即时在线解读", "合约风险复核", "项目报告复核"],
  },
  {
    id: "e2",
    name: "林知夏",
    english: "Sophia Lin",
    field: "DeFi",
    title: "DeFi 协议研究顾问",
    bio: "关注去中心化金融产品机制、协议治理和公开数据核验，提供结构化的协议研究与报告复核。",
    price: 150,
    rating: 4.9,
    count: 96,
    response: "约 8 分钟",
    online: true,
    review: "approved",
    avatar: 1,
    services: ["即时在线解读", "预约解读", "项目报告复核"],
  },
  {
    id: "e3",
    name: "Alex Morgan",
    english: "Alex Morgan",
    field: "链上数据",
    title: "链上数据分析顾问",
    bio: "关注钱包行为、资金流向与地址关联分析。区分可验证链上事实与关联关系推断。",
    price: 220,
    rating: 4.8,
    count: 84,
    response: "约 15 分钟",
    online: false,
    review: "approved",
    avatar: 2,
    services: ["预约解读", "单项指标解释", "定制研究服务"],
  },
  {
    id: "e4",
    name: "周予安",
    english: "Claire Zhou",
    field: "Tokenomics",
    title: "代币经济模型研究顾问",
    bio: "专注代币分配、解锁安排与治理模型，以多来源证据构建可理解的代币经济研究框架。",
    price: 160,
    rating: 4.9,
    count: 112,
    response: "约 10 分钟",
    online: true,
    review: "approved",
    avatar: 3,
    services: ["即时在线解读", "单项指标解释", "定制研究服务"],
  },
  {
    id: "e5",
    name: "Rohan Mehta",
    english: "Rohan Mehta",
    field: "项目研究",
    title: "Web3 基本面研究顾问",
    bio: "提供项目公开信息、产品定位、开发活动及运营信息的结构化分析与专业补充。",
    price: 200,
    rating: 4.8,
    count: 67,
    response: "约 20 分钟",
    online: false,
    review: "pending",
    avatar: 4,
    services: ["预约解读", "项目报告复核", "定制研究服务"],
  },
  {
    id: "e6",
    name: "许明远",
    english: "Daniel Xu",
    field: "安全审计",
    title: "合约安全复核顾问",
    bio: "关注权限边界、资金保管与关键函数审查，提供独立研究意见。专业复核不替代完整安全审计。",
    price: 280,
    rating: 5.0,
    count: 73,
    response: "约 12 分钟",
    online: true,
    review: "approved",
    avatar: 5,
    services: ["合约风险复核", "项目报告复核", "定制研究服务"],
  },
];
export function commissionSplit(amount: number, percent: number) {
  const safeAmount = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const rate = Math.min(100, Math.max(0, Number.isFinite(percent) ? percent : 0));
  const platform = Math.round(safeAmount * rate) / 100;
  return { platform, expert: Math.round((safeAmount - platform) * 100) / 100 };
}
export function transitionOrder(
  order: Order,
  action: "accept" | "reject" | "start" | "deliver" | "confirm",
): Order {
  const next: Record<string, Partial<Record<OrderStatus, OrderStatus>>> = {
    accept: { pending: "accepted" },
    reject: { pending: "cancelled" },
    start: { accepted: "active" },
    deliver: { accepted: "review", active: "review" },
    confirm: { review: "completed" },
  };
  const status = next[action]?.[order.status];
  return status ? { ...order, status } : order;
}
export function expertEarnings(orders: Order[], id: string) {
  return orders
    .filter((o) => o.expertId === id && o.status === "completed")
    .reduce((sum, o) => sum + commissionSplit(o.amount, o.commission).expert, 0);
}
export function createInitialState(): DemoState {
  return {
    experts: initialExperts.map((e) => ({ ...e })),
    research: [
      {
        id: "nova",
        subject: "Nova Protocol",
        type: "项目研究",
        mode: "normal",
        created: "2026-12-04 10:36",
        status: "completed",
      },
      {
        id: "nova-pro",
        subject: "Nova Protocol",
        type: "合约研究",
        mode: "pro",
        created: "2026-12-03 14:20",
        status: "completed",
      },
      {
        id: "nova-wallet",
        subject: "Nova Protocol · 示例钱包",
        type: "钱包研究",
        mode: "normal",
        created: "2026-12-02 09:12",
        status: "completed",
      },
    ],
    orders: Array.from({ length: 8 }, (_, i) => ({
      id: `EX-${1001 + i}`,
      expertId: `e${(i % 6) + 1}`,
      subject: "Nova Protocol",
      service: services[i % services.length] ?? "项目报告复核",
      amount: initialExperts[i % 6]?.price ?? 180,
      commission: 20,
      status:
        (
          [
            "pending",
            "accepted",
            "active",
            "review",
            "completed",
            "cancelled",
            "completed",
            "pending",
          ] as OrderStatus[]
        )[i] ?? "pending",
      created: `2026-12-0${4 - (i % 3)} 10:30`,
      requirement: "请帮我解释 Nova Protocol 的合约权限与持仓分布，区分事实与尚未确认的信息。",
      delivery:
        i === 3 || i === 4 || i === 6
          ? "已复核原始报告：合约源码公开属于可验证的示例事实；升级权限治理和地址关联关系仍需补充证据，不能视为已确认风险。"
          : "",
      evidence:
        i === 3 || i === 4 || i === 6
          ? "补充证据：Demo 合约权限清单 v1.2，与原始报告独立保存。"
          : "",
      opinion: "补充说明",
      rating: i === 4 || i === 6 ? 5 : 0,
      feedback: i === 4 || i === 6 ? "解释清晰，帮助我理解了报告的局限。" : "",
    })),
    dailyLimit: 5,
    schedule: "周一至周五 09:00–18:00",
    servicePrice: 180,
    profileName: "陈亦舟",
    profileBio: initialExperts[0]?.bio ?? "",
  };
}
