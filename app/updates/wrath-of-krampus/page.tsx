import Link from "next/link";
import { ExpansionPage, guideSectionHeading } from "@/components/steal-an-egg/ExpansionPage";
import { buildMetadata } from "@/lib/seo";

const pathname = "/updates/wrath-of-krampus/";
const title = "Steal an Egg Wrath of Krampus – Release Time & Christmas World";
const description = "See the Steal an Egg Wrath of Krampus release time, confirmed Christmas World teaser details, Krampus update information, and what is known before launch.";
export const metadata = buildMetadata({ title, description, pathname });

const releaseTimes = [
  ["UTC", "Dec 12 · 15:00", "Dec 16 · 19:00"],
  ["US Eastern (EST)", "Dec 12 · 10:00", "Dec 16 · 14:00"],
  ["US Pacific (PST)", "Dec 12 · 07:00", "Dec 16 · 11:00"],
  ["India (IST)", "Dec 12 · 20:30", "Dec 17 · 00:30"],
  ["Taiwan (UTC+8)", "Dec 12 · 23:00", "Dec 17 · 03:00"],
  ["Japan (JST)", "Dec 13 · 00:00", "Dec 17 · 04:00"],
];

const confirmed = [
  ["Name", "Wrath of Krampus"],
  ["Update", "Update 17"],
  ["Start (UTC)", "Dec 12, 2026 · 15:00"],
  ["Listed end (UTC)", "Dec 16, 2026 · 19:00"],
  ["Christmas World", "Confirmed in the event listing"],
  ["Krampus", "Named in the teaser"],
  ["Eggs / pets", "Not announced yet"],
  ["Currency / shop / mutation", "Not announced yet"],
];

export default function Page() {
  return <ExpansionPage title={"Steal an Egg Wrath of Krampus Update"} description={description} pathname={pathname}
    crumbs={[{"label": "Updates", "href": "/updates/"}, {"label": "Wrath of Krampus"}]}
    summary={"COMING SOON: Steal an Egg Wrath of Krampus is the upcoming Update 17. As of December 9 it is not live yet. The teaser says Gunner has finished the portal to Christmas World, and Krampus is already on the other side."}
    lead={<dl className="grid gap-4 sm:grid-cols-2"><div><dt className="text-sm text-muted-foreground">Status, checked Dec 9</dt><dd className="mt-1 font-semibold text-foreground">UPCOMING · Not live yet</dd></div><div><dt className="text-sm text-muted-foreground">Release (UTC)</dt><dd className="mt-1 font-semibold text-foreground">Dec 12, 2026 · 15:00</dd></div><div><dt className="text-sm text-muted-foreground">Listed end (UTC)</dt><dd className="mt-1 font-semibold text-foreground">Dec 16, 2026 · 19:00</dd></div><div><dt className="text-sm text-muted-foreground">Confirmed theme</dt><dd className="mt-1 font-semibold text-foreground">Christmas World / Krampus</dd></div></dl>}
    faqTitle={"Wrath of Krampus FAQ"}
    faqs={[{"question": "When does Wrath of Krampus start?", "answer": "December 12, 2026 at 15:00 UTC, which is 10:00 AM Eastern and 7:00 AM Pacific."}, {"question": "When does the event end?", "answer": "The listing ends December 16, 2026 at 19:00 UTC, a window of about 100 hours."}, {"question": "Is Krampus confirmed?", "answer": "Krampus is named in the official teaser. His role in gameplay, such as a boss fight, has not been announced."}, {"question": "Is Christmas World confirmed?", "answer": "Yes. The event listing says Christmas World opens with this update through Gunner's portal."}, {"question": "Are new eggs confirmed?", "answer": "No egg names have been announced yet."}, {"question": "Are new pets confirmed?", "answer": "No pet names, rarities or incomes have been announced yet."}]}
    related={[{"href": "/updates/", "label": "Updates hub"}, {"href": "/eggs/bounty-egg/", "label": "Bounty Egg from Gunner's Workbench"}, {"href": "/mutations/wanted/", "label": "Wanted Mutation"}, {"href": "/updates/frozen-awakening/", "label": "Frozen Awakening"}]}
  >
    <section className="space-y-3"><h2 className={guideSectionHeading}>Wrath of Krampus Release Time</h2><p>The listed start is December 12 at 15:00 UTC. Every row below is that same moment in local time. US clocks are on standard time in December.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Wrath of Krampus start and end times by time zone</caption><thead><tr><th scope="col" className="p-3">Time zone</th><th scope="col" className="p-3">Start</th><th scope="col" className="p-3">Listed end</th></tr></thead><tbody>{releaseTimes.map(([zone, start, end]) => <tr key={zone} className="border-t border-border"><th scope="row" className="p-3">{zone}</th><td className="p-3">{start}</td><td className="p-3">{end}</td></tr>)}</tbody></table></div></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Is Wrath of Krampus?</h2><p>It is the Christmas update that follows Update 16, Gunner the Bounty Hunter. The official teaser says Gunner has collected all the parts needed to finish the portal to Christmas World, and that Krampus must already be inside causing chaos. That is the full story so far. The teaser does not describe a boss fight or how Krampus is played.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Has Been Confirmed?</h2><p>These details come from the Roblox event listing as reproduced by the references below. The official page loads with JavaScript, and its full text could not be read directly in this check.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Wrath of Krampus confirmed details</caption><thead><tr><th scope="col" className="p-3">Detail</th><th scope="col" className="p-3">Status</th></tr></thead><tbody>{confirmed.map(([detail, status]) => <tr key={detail} className="border-t border-border"><th scope="row" className="p-3">{detail}</th><td className="p-3">{status}</td></tr>)}</tbody></table></div></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Christmas World</h2><p>Christmas World is the area this update opens, reached through the portal Gunner was building. Its location, layout and entry steps have not been published, and it is not yet known whether it stays after the event. This section will be updated once the world is live.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Is Not Announced Yet?</h2><p>No new eggs, pets, rarities, currency, shop, mutation or rewards have been named. Krampus mechanics, drop rates and codes are also unannounced. Treat any list that fills these gaps before launch as a guess.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>How to Prepare for Wrath of Krampus</h2><p>Save the release time for your time zone. At launch, look for the portal or event prompt in game. Nothing needs to be bought in advance, so keep your usual resources. If you still have Scrap or Bounty DNA, check whether <Link href="/eggs/bounty-egg/" className="seo-link">Gunner&apos;s Workbench</Link> is still open.</p></section>
    <aside className="space-y-3 rounded-xl border border-border p-4 text-sm"><p>Sources checked December 9, 2026. Follow current in-game notices for changes.</p><div className="flex flex-wrap gap-4"><a className="seo-link" href="https://www.roblox.com/events/2224579986505990925">Roblox event listing</a><a className="seo-link" href="https://eggping.com/updates/17-wrath-of-krampus">Listing transcript and release time</a><a className="seo-link" href="https://stealaneggindex.com/updates">Listing window reference</a></div></aside>
  </ExpansionPage>;
}
