import { contacts } from "../lib/site";
import { btnGold } from "../lib/ui";

export function MobileBar() {
  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-[850] hidden grid-cols-2 gap-2 bg-ink px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] max-md:grid">
      <a className={`${btnGold} w-full`} href={contacts.whatsapp}>
        WhatsApp
      </a>
      <a className={`${btnGold} w-full`} href="/get-a-quote/">
        Get a Quote
      </a>
    </div>
  );
}
