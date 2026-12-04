import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  FileCheck2,
  Globe2,
  LayoutDashboard,
  Menu,
  Network,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
  Wallet,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Logo, DemoLabel } from "./common";
const publicNav = [
  { to: "/product", label: "产品能力" },
  { to: "/research", label: "研究案例" },
  { to: "/experts", label: "专家市场" },
  { to: "/business", label: "商业模式" },
  { to: "/about", label: "关于我们" },
] as const;
const userNav = [
  { to: "/app", label: "新建研究", icon: Sparkles },
  { to: "/app/history", label: "我的研究", icon: FileCheck2 },
  { to: "/app/pro", label: "专业研究", icon: ShieldCheck },
  { to: "/app/experts", label: "专家服务", icon: Network },
  { to: "/app/orders", label: "我的订单", icon: ShoppingBag },
  { to: "/app/profile", label: "个人中心", icon: UserRound },
] as const;
const expertNav = [
  { to: "/expert/dashboard", label: "工作台", icon: LayoutDashboard },
  { to: "/expert/services", label: "我的服务", icon: Settings2 },
  { to: "/expert/orders", label: "订单管理", icon: ShoppingBag },
  { to: "/expert/profile", label: "专家资料", icon: UserRound },
  { to: "/expert/earnings", label: "收益中心", icon: Wallet },
] as const;
const adminNav = [
  { to: "/admin", label: "管理概览", icon: LayoutDashboard },
  { to: "/admin/experts", label: "专家审核", icon: ShieldCheck },
  { to: "/admin/orders", label: "订单管理", icon: ShoppingBag },
  { to: "/admin/research", label: "研究任务", icon: FileCheck2 },
  { to: "/admin/analytics", label: "平台数据", icon: ChartNoAxesCombined },
] as const;
export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [mobile, setMobile] = useState(false);
  const [notification, setNotification] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const app = pathname === "/app" || pathname.startsWith("/app/");
  const expert = pathname.startsWith("/expert/");
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  const nav = admin ? adminNav : expert ? expertNav : userNav;
  const navLabel = admin ? "平台管理端" : expert ? "专家服务端" : "研究工作台";
  const active = (path: string) =>
    pathname === path || (path !== "/app" && path !== "/admin" && pathname.startsWith(path + "/"));
  if (!app && !expert && !admin)
    return (
      <>
        <header className="site-header">
          <div className="container-page flex items-center gap-6">
            <Logo />
            <nav className="site-nav" aria-label="官网导航">
              {publicNav.map((n) => (
                <Link className={active(n.to) ? "active" : ""} key={n.to} to={n.to}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3 ml-auto">
              <Button asChild variant="ghost" className="hide-mobile">
                <Link to="/app/profile">登录</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/app">
                  开始体验 <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="打开导航"
                onClick={() => setMobile(!mobile)}
              >
                {mobile ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </header>
        {mobile && (
          <nav className="border-b border-border p-4 flex flex-wrap gap-5 bg-background">
            {publicNav.map((n) => (
              <Link onClick={() => setMobile(false)} key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container-page">
            <div className="flex justify-between gap-6 flex-wrap">
              <div>
                <Logo />
                <p className="text-xs opacity-60 mt-4">
                  Professional Research, Within Everyone’s Reach.
                </p>
              </div>
              <nav className="footer-links">
                {publicNav.map((n) => (
                  <Link to={n.to} key={n.to}>
                    {n.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="footer-bottom">
              <span>© 2026 EvidenceX · AI Research + Human Expert Marketplace</span>
              <div className="flex gap-5">
                <Link to="/privacy">隐私说明</Link>
                <Link to="/terms">服务条款</Link>
                <span>产品 Demo · 非投资建议</span>
              </div>
            </div>
          </div>
        </footer>
      </>
    );
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Logo />
        <div className="sidebar-label">
          {admin ? "PLATFORM ADMIN" : expert ? "EXPERT WORKSPACE" : "RESEARCH WORKSPACE"}
        </div>
        <nav className="side-nav">
          {nav.map((n) => (
            <Link to={n.to} key={n.to} className={active(n.to) ? "active" : ""}>
              <n.icon size={17} />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="px-3 pb-5 border-b border-brand-foreground/10">
            <div className="flex gap-2 items-center mb-2">
              <span className="online-dot" />
              DEMO ENVIRONMENT
            </div>
            <p className="leading-6 opacity-70">
              模拟研究 · 示例专家
              <br />
              不发生真实付款
            </p>
          </div>
          <Link to="/" className="flex gap-2 items-center p-3 mt-3">
            <Globe2 size={15} />
            返回 EvidenceX 官网
          </Link>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hide-mobile">
              EvidenceX <span className="mx-2 text-border">/</span> {navLabel}
            </span>
            <div className="md:hidden">
              <Logo />
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <Button
              variant="ghost"
              size="icon"
              title="搜索研究"
              aria-label="搜索研究入口"
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="通知"
              title="通知"
              onClick={() => setNotification(true)}
            >
              <Bell />
            </Button>
            <select
              aria-label="切换演示角色"
              className="text-xs border-0 bg-muted py-2"
              value={admin ? "admin" : expert ? "expert" : "user"}
              onChange={(e) => {
                navigate({
                  to:
                    e.target.value === "admin"
                      ? "/admin"
                      : e.target.value === "expert"
                        ? "/expert/dashboard"
                        : "/app",
                });
              }}
            >
              <option value="user">体验用户</option>
              <option value="expert">专家身份</option>
              <option value="admin">平台运营</option>
            </select>
            <span className="size-8 rounded-full bg-accent grid place-items-center text-primary text-xs hide-mobile">
              {admin ? "A" : expert ? "陈" : "D"}
            </span>
          </div>
        </header>
        <nav className="mobile-nav">
          {nav.map((n) => (
            <Link to={n.to} key={n.to} className={active(n.to) ? "active" : ""}>
              {n.label}
            </Link>
          ))}
        </nav>
        <main className="app-content">{children}</main>
      </div>
      <Dialog open={notification} onOpenChange={setNotification}>
        <DialogContent>
          <DialogTitle>通知中心</DialogTitle>
          <DialogDescription>Demo 服务与研究通知</DialogDescription>
          <div className="space-y-5 text-xs leading-7">
            <p>
              <span className="text-primary">研究报告</span> · Nova Protocol
              示例研究已完成，可在我的研究中查看。
            </p>
            <p>
              <span className="text-success">专家服务</span> ·
              订单状态会随专家接单、交付和用户确认自动同步。
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/app/orders" onClick={() => setNotification(false)}>
              查看服务订单
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogTitle>搜索研究</DialogTitle>
          <DialogDescription>搜索你的本地 Demo 研究记录</DialogDescription>
          <input
            aria-label="全局搜索研究"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="项目名称或研究对象"
          />
          <Button asChild>
            <Link to="/app/history" search={{ q: search }} onClick={() => setSearchOpen(false)}>
              查看研究记录 <ArrowRight />
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            {search ? `研究关键词：${search}` : "在研究记录页按关键词筛选报告。"}
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
