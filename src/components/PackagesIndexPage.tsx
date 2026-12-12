import { useEffect } from "react";
import { indexPackages, packagesIndex, packagesIndexSeo } from "../content/packages";
import { madridPhase } from "../lib/period";
import { applySeo } from "../lib/seo";
import { btnNavy, section, wrap } from "../lib/ui";
import { PackageFinder, PackagesGrid } from "./PackageFinder";
import { PageHero } from "./PageHero";

export function PackagesIndexPage() {
  const phase = madridPhase();
  const packages = indexPackages(phase);

  useEffect(() => {
    applySeo(packagesIndexSeo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero label={packagesIndex.label} title={packagesIndex.title} text={packagesIndex.intro} />
      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <PackagesGrid packages={packages} />
          <p className="mx-auto mt-10 max-w-[42rem] text-center text-base leading-relaxed">{packagesIndex.note}</p>
        </div>
      </section>
      <section className={`${section} bg-paper`}>
        <div className={wrap}>
          <PackageFinder packages={packages} />
          <div className="mt-10 flex justify-center">
            <a className={btnNavy} href={packagesIndex.closer.href}>
              {packagesIndex.closer.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
