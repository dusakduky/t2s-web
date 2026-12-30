import { useEffect, useLayoutEffect, useState } from "react";
import { CookieBanner } from "./components/CookieBanner";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { MobileBar } from "./components/MobileBar";
import { NotFoundPage } from "./components/NotFoundPage";
import { ServiceDetailPage } from "./components/ServiceDetailPage";
import { ServicesIndexPage } from "./components/ServicesIndexPage";
import { PackagesIndexPage } from "./components/PackagesIndexPage";
import { PackageDetailPage } from "./components/PackageDetailPage";
import { QuotePage } from "./components/QuotePage";
import { BarcelonaPage, MadridPage } from "./components/CityPage";
import { AboutPage, ContactPage, GoldPage, PrivacyPage } from "./components/SimplePages";
import { InstitutionsPage } from "./components/InstitutionsPage";
import { HubPage } from "./components/HubPage";
import { GuidePage } from "./components/GuidePage";
import { packageDetail } from "./content/packages";
import { guideBySlug } from "./content/hub";
import {
  accommodationPage,
  documentsPage,
  familyPage,
  guardianshipPage,
  homologationPage,
  relocationPage,
  remotePage,
} from "./content/services";
import { madridPhase } from "./lib/period";
import { bindReveal } from "./lib/reveal";
import { isCityCode, isInternalHref, readLocation, storeCity, type AppLocation } from "./lib/routing";

function Page({ path, search }: { path: string; search: string }) {
  const phase = madridPhase();
  if (path.startsWith("/packages/") && path !== "/packages") {
    const slug = path.slice("/packages/".length);
    const page = packageDetail(slug, phase);
    return page ? <PackageDetailPage page={page} /> : <NotFoundPage />;
  }
  if (path.startsWith("/student-hub/") && path !== "/student-hub") {
    const slug = path.slice("/student-hub/".length);
    const guide = guideBySlug(slug);
    return guide ? <GuidePage guide={guide} /> : <NotFoundPage />;
  }
  switch (path) {
    case "/":
      return <HomePage />;
    case "/services":
      return <ServicesIndexPage />;
    case "/services/student-relocation":
      return <ServiceDetailPage page={relocationPage(phase)} />;
    case "/services/student-accommodation":
      return <ServiceDetailPage page={accommodationPage(phase)} />;
    case "/services/immigration-and-documents":
      return <ServiceDetailPage page={documentsPage(phase)} />;
    case "/services/family-support":
      return <ServiceDetailPage page={familyPage(phase)} />;
    case "/services/remote-relocation":
      return <ServiceDetailPage page={remotePage(phase)} />;
    case "/services/academic-guardianship":
      return <ServiceDetailPage page={guardianshipPage(phase)} />;
    case "/homologation":
      return <ServiceDetailPage page={homologationPage()} />;
    case "/packages":
      return <PackagesIndexPage />;
    case "/get-a-quote":
      return <QuotePage search={search} />;
    case "/barcelona":
      return <BarcelonaPage />;
    case "/madrid":
      return <MadridPage />;
    case "/for-institutions":
      return <InstitutionsPage />;
    case "/about-us":
      return <AboutPage />;
    case "/contact":
      return <ContactPage />;
    case "/student-hub":
      return <HubPage search={search} />;
    case "/gold-package":
      return <GoldPage />;
    case "/privacy-policy":
      return <PrivacyPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const [location, setLocation] = useState<AppLocation>(readLocation);

  useEffect(() => {
    const sync = () => setLocation(readLocation());
    const onClick = (event: globalThis.MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !isInternalHref(href) || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      if (url.pathname + url.search + url.hash === window.location.pathname + window.location.search + window.location.hash) {
        if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
        return;
      }
      window.history.pushState({}, "", url.pathname + url.search + url.hash);
      sync();
    };
    window.addEventListener("popstate", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const city = new URLSearchParams(location.search).get("city");
    if (isCityCode(city)) storeCity(city);
  }, [location.search]);

  useLayoutEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
    const root = document.getElementById("t2s-content");
    if (!root) return;
    return bindReveal(root);
  }, [location.path, location.hash]);

  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [location.path, location.search, location.hash]);

  return (
    <>
      <a
        className="sr-only rounded-lg bg-white px-4 py-3 text-ink no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1001]"
        href="#t2s-content"
      >
        Skip to content
      </a>
      <Header key={location.path} />
      <Page path={location.path} search={location.search} />
      <Footer />
      <MobileBar />
      <CookieBanner />
    </>
  );
}
