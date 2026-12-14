import type { FeeRow } from "../content/services";
import { btnGold, heading } from "../lib/ui";

type FeeTableProps = {
  id?: string;
  title: string;
  intro?: string;
  rows: readonly FeeRow[];
  note?: string;
  showPrices: boolean;
  periodHeads?: boolean;
};

export function FeeTable({ id, title, intro, rows, note, showPrices, periodHeads }: FeeTableProps) {
  const enquiry = rows.some((row) => row.href);
  const heads = periodHeads
    ? ["Period", "Price"]
    : showPrices
      ? ["Service", "Fee", ...(enquiry ? ["Enquiry"] : [])]
      : ["Service", ...(enquiry ? ["Enquiry"] : [])];

  return (
    <div id={id}>
      <h2 className={`${heading} mx-auto max-w-[16ch] text-center`}>{title}</h2>
      {intro ? <p className="mx-auto mb-8 max-w-[42rem] text-center text-base leading-relaxed">{intro}</p> : null}

      <div className="hidden overflow-hidden rounded-[20px] bg-white shadow-[0_18px_40px_rgba(31,42,68,0.07)] md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-ink text-sand">
            <tr>
              {heads.map((head) => (
                <th
                  className={`px-7 py-4 text-sm font-semibold tracking-[0.04em] uppercase ${head === "Enquiry" ? "text-right" : ""}`}
                  scope="col"
                  key={head}
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr className="border-t border-ink/10" key={row.name}>
                <th className="w-full px-7 py-5 text-base font-semibold" scope="row">
                  {row.name}
                </th>
                {showPrices ? (
                  <td className="px-7 py-5 font-serif text-[28px] leading-none font-medium whitespace-nowrap">{row.fee}</td>
                ) : null}
                {enquiry ? (
                  <td className="px-7 py-5 text-right whitespace-nowrap">
                    {row.href ? (
                      <a className={btnGold} href={row.href} aria-label={row.aria || undefined}>
                        Request a Quote
                      </a>
                    ) : null}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {rows.map((row) => (
          <article className="flex flex-col gap-4 rounded-[20px] bg-white p-6 shadow-[0_18px_40px_rgba(31,42,68,0.07)]" key={row.name}>
            <h3 className="text-lg leading-snug font-bold">{row.name}</h3>
            {showPrices ? <p className="font-serif text-[32px] leading-none font-medium">{row.fee}</p> : null}
            {row.href ? (
              <a className={`${btnGold} w-full`} href={row.href} aria-label={row.aria || undefined}>
                Request a Quote
              </a>
            ) : null}
          </article>
        ))}
      </div>

      {note ? <p className="mt-8 max-w-[42rem] text-base leading-relaxed">{note}</p> : null}
    </div>
  );
}
