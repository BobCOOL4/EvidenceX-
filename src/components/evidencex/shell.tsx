import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  ChartNoAxesCombined,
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
import { Logo } from "./common";
import { LanguageEffects, LanguageSwitcher } from "./language-switcher";
import { useDemoI18n } from "@/lib/demo/localize";

const publicNav = [
  { to: "/product", key: "product" },
  { to: "/research", key: "cases" },
  { to: "/how-it-works", key: "how" },
  { to: "/business", key: "business" },
  { to: "/about", key: "about" },
] as const;
const userNav = [
  { to: "/app", key: "newResearch", icon: Sparkles },
  { to: "/app/history", key: "myResearch", icon: FileCheck2 },
  { to: "/app/pro", key: "proResearch", icon: ShieldCheck },
  { to: "/app/experts", key: "expertServices", icon: Network },
  { to: "/app/orders", key: "myOrders", icon: ShoppingBag },
  { to: "/app/profile", key: "profile", icon: UserRound },
] as const;
const expertNav = [
  { to: "/expert/dashboard", key: "dashboard", icon: LayoutDashboard },
  { to: "/expert/services", key: "myServices", icon: Settings2 },
  { to: "/expert/orders", key: "orderManagement", icon: ShoppingBag },
  { to: "/expert/profile", key: "expertProfile", icon: UserRound },
  { to: "/expert/earnings", key: "earnings", icon: Wallet },
] as const;
const adminNav = [
  { to: "/admin", key: "adminOverview", icon: LayoutDashboard },
  { to: "/admin/experts", key: "expertReview", icon: ShieldCheck },
  { to: "/admin/orders", key: "orderManagement", icon: ShoppingBag },
  { to: "/admin/research", key: "researchTasks", icon: FileCheck2 },
  { to: "/admin/analytics", key: "analytics", icon: ChartNoAxesCombined },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { t } = useDemoI18n();
  const [mobile, setMobile] = useState(false);
  const [notification, setNotification] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const app = pathname === "/app" || pathname.startsWith("/app/");
  const expert = pathname.startsWith("/expert/");
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  const nav = admin ? adminNav : expert ? expertNav : userNav;
  const navLabel = admin ? t("shell.admin") : expert ? t("shell.expert") : t("shell.workspace");
  const active = (path: string) =>
    pathname === path || (path !== "/app" && path !== "/admin" && pathname.startsWith(path + "/"));

  if (!app && !expert && !admin)
    return (
      <>
        <LanguageEffects />
        <header className="site-header">
          <div className="container-page flex items-center gap-5">
            <Logo />
            <nav className="site-nav" aria-label={t("shell.publicNav")}>
              {publicNav.map((item) => (
                <Link className={active(item.to) ? "active" : ""} key={item.to} to={item.to}>
                  {t(`nav.${item.key}`)}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2 ml-auto">
              <LanguageSwitcher compact />
              <Button asChild variant="ghost" className="hide-mobile">
                <Link to="/app/profile">{t("common.login")}</Link>
              </Button>
              <Button asChild size="sm" className="hide-mobile">
                <Link to="/app">
                  {t("common.startResearch")} <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label={t("common.openMenu")}
                onClick={() => setMobile(!mobile)}
              >
                {mobile ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </header>
        {mobile && (
          <nav className="public-mobile-nav" aria-label={t("shell.publicNav")}>
            {[...publicNav, { to: "/experts", key: "experts" } as const].map((item) => (
              <Link onClick={() => setMobile(false)} key={item.to} to={item.to}>
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <Link onClick={() => setMobile(false)} to="/app" className="text-primary">
              {t("common.startResearch")}
            </Link>
          </nav>
        )}
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container-page">
            <div className="flex justify-between gap-6 flex-wrap">
              <div>
                <Logo />
                <p className="text-xs opacity-60 mt-4">{t("common.sloganEn")}</p>
              </div>
              <nav className="footer-links" aria-label={t("shell.footerNav")}>
                {[...publicNav, { to: "/experts", key: "experts" } as const].map((item) => (
                  <Link to={item.to} key={item.to}>
                    {t(`nav.${item.key}`)}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="footer-bottom">
              <span>{t("shell.copyright")}</span>
              <div className="flex gap-5 flex-wrap">
                <Link to="/privacy">{t("common.privacy")}</Link>
                <Link to="/terms">{t("common.terms")}</Link>
                <span>{t("common.demoNotice")}</span>
              </div>
            </div>
          </div>
        </footer>
      </>
    );

  return (
    <div className="app-shell">
      <LanguageEffects />
      <aside className="app-sidebar">
        <Logo />
        <div className="sidebar-label">
          {admin ? t("shell.admin") : expert ? t("shell.expert") : t("shell.workspace")}
        </div>
        <nav className="side-nav">
          {nav.map((item) => (
            <Link to={item.to} key={item.to} className={active(item.to) ? "active" : ""}>
              <item.icon size={17} />
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="px-3 pb-5 border-b border-brand-foreground/10">
            <div className="flex gap-2 items-center mb-2">
              <span className="online-dot" />
              {t("shell.demoEnvironmentLabel")}
            </div>
            <p className="leading-6 opacity-70">{t("shell.demoEnvironment")}</p>
          </div>
          <Link to="/" className="flex gap-2 items-center p-3 mt-3">
            <Globe2 size={15} />
            {t("shell.backHome")}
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
          <div className="flex gap-2 items-center">
            <LanguageSwitcher compact />
            <Button
              variant="ghost"
              size="icon"
              title={t("shell.searchResearch")}
              aria-label={t("shell.searchResearch")}
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("shell.notifications")}
              title={t("shell.notifications")}
              onClick={() => setNotification(true)}
            >
              <Bell />
            </Button>
            <select
              aria-label={t("shell.switchRole")}
              className="role-select text-xs border-0 bg-muted py-2"
              value={admin ? "admin" : expert ? "expert" : "user"}
              onChange={(event) =>
                navigate({
                  to:
                    event.target.value === "admin"
                      ? "/admin"
                      : event.target.value === "expert"
                        ? "/expert/dashboard"
                        : "/app",
                })
              }
            >
              <option value="user">{t("shell.userRole")}</option>
              <option value="expert">{t("shell.expertRole")}</option>
              <option value="admin">{t("shell.adminRole")}</option>
            </select>
            <span className="size-8 rounded-full bg-accent grid place-items-center text-primary text-xs hide-mobile">
              {admin ? "A" : expert ? "E" : "D"}
            </span>
          </div>
        </header>
        <nav className="mobile-nav">
          {nav.map((item) => (
            <Link to={item.to} key={item.to} className={active(item.to) ? "active" : ""}>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>
        <main className="app-content">{children}</main>
      </div>
      <Dialog open={notification} onOpenChange={setNotification}>
        <DialogContent>
          <DialogTitle>{t("shell.notificationCenter")}</DialogTitle>
          <DialogDescription>{t("shell.notificationDescription")}</DialogDescription>
          <div className="space-y-5 text-xs leading-7">
            <p>
              <span className="text-primary">{t("shell.researchReport")}</span>
              {t("shell.reportNotification")}
            </p>
            <p>
              <span className="text-success">{t("nav.expertServices")}</span>
              {t("shell.orderNotification")}
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/app/orders" onClick={() => setNotification(false)}>
              {t("shell.viewOrders")}
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogTitle>{t("shell.searchResearch")}</DialogTitle>
          <DialogDescription>{t("shell.searchDescription")}</DialogDescription>
          <input
            aria-label={t("shell.globalSearch")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("shell.searchPlaceholder")}
          />
          <Button asChild>
            <Link to="/app/history" search={{ q: search }} onClick={() => setSearchOpen(false)}>
              {t("shell.viewResearch")} <ArrowRight />
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            {search ? t("shell.searchKeyword", { keyword: search }) : t("shell.searchHint")}
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
