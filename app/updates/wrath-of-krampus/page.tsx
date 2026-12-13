import Link from "next/link";
import { ExpansionPage, guideSectionHeading } from "@/components/steal-an-egg/ExpansionPage";
import { buildMetadata } from "@/lib/seo";

const pathname = "/updates/wrath-of-krampus/";
const title = "Steal an Egg Wrath of Krampus – Release Time & Christmas World";
const description = "See the Steal an Egg Wrath of Krampus release time, live Christmas World details, Cursed Bells, Christmas Egg, Candycane Mutation, and the next Trade Hub update.";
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
  ["Christmas World", "Open · three biomes"],
  ["Krampus", "Santa rescue and Trade Hub announced for Part 2"],
  ["Eggs / pets", "Christmas Egg; Frosted Sovereign milestone"],
  ["Currency / shop / mutation", "Cursed Bells; Christmas Crate; Flint’s Exchange / Candycane"],
];

export default function Page() {
  return <ExpansionPage title={"Steal an Egg Wrath of Krampus Update"} description={description} pathname={pathname}
    crumbs={[{"label": "Updates", "href": "/updates/"}, {"label": "Wrath of Krampus"}]}
    summary={"LIVE: Steal an Egg Wrath of Krampus opened Christmas World on December 12, 2026. Update 17 adds Cursed Bells, Christmas Egg, Flint’s Mine and the Advent Calendar. Trading is a separate upcoming update on December 19."}
    lead={<dl className="grid gap-4 sm:grid-cols-2"><div><dt className="text-sm text-muted-foreground">Status, checked Dec 13</dt><dd className="mt-1 font-semibold text-foreground">LIVE · Christmas World open</dd></div><div><dt className="text-sm text-muted-foreground">Release (UTC)</dt><dd className="mt-1 font-semibold text-foreground">Dec 12, 2026 · 15:00</dd></div><div><dt className="text-sm text-muted-foreground">Listed end (UTC)</dt><dd className="mt-1 font-semibold text-foreground">Dec 16, 2026 · 19:00</dd></div><div><dt className="text-sm text-muted-foreground">Confirmed theme</dt><dd className="mt-1 font-semibold text-foreground">Christmas World / Krampus</dd></div></dl>}
    faqTitle={"Wrath of Krampus FAQ"}
    faqs={[{"question": "When does Wrath of Krampus start?", "answer": "December 12, 2026 at 15:00 UTC, which is 10:00 AM Eastern and 7:00 AM Pacific."}, {"question": "When does the event end?", "answer": "The Roblox listing ends December 16, 2026 at 19:00 UTC. This does not confirm when Christmas World or its rewards leave."}, {"question": "Is Krampus confirmed?", "answer": "Yes. The next update teaser says players must defeat Krampus and free Santa to unlock the Trade Hub on December 19. Detailed boss mechanics are not announced here."}, {"question": "Is Christmas World confirmed?", "answer": "Yes. The event listing says Christmas World opens with this update through Gunner's portal."}, {"question": "Are new eggs confirmed?", "answer": "Yes. Christmas Egg is available for 1,500 Cursed Bells. Frosted Sovereign has a separate cumulative Bells milestone."}, {"question": "Are new pets confirmed?", "answer": "Yes. The reported Christmas Egg pool includes Eternal Tree Spirit, while Divine Frosted Sovereign is a separate event reward."}]}
    related={[{"href": "/updates/", "label": "Updates hub"}, {"href": "/eggs/bounty-egg/", "label": "Bounty Egg from Gunner's Workbench"}, {"href": "/mutations/wanted/", "label": "Wanted Mutation"}, {"href": "/updates/frozen-awakening/", "label": "Frozen Awakening"}]}
  >
    <section className="space-y-3"><h2 className={guideSectionHeading}>Wrath of Krampus Release Time</h2><p>The listed start is December 12 at 15:00 UTC. Every row below is that same moment in local time. US clocks are on standard time in December.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Wrath of Krampus start and end times by time zone</caption><thead><tr><th scope="col" className="p-3">Time zone</th><th scope="col" className="p-3">Start</th><th scope="col" className="p-3">Listed end</th></tr></thead><tbody>{releaseTimes.map(([zone, start, end]) => <tr key={zone} className="border-t border-border"><th scope="row" className="p-3">{zone}</th><td className="p-3">{start}</td><td className="p-3">{end}</td></tr>)}</tbody></table></div></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Is Wrath of Krampus?</h2><p>It is the live Christmas update that follows Update 16, Gunner the Bounty Hunter. Gunner’s portal now leads to Christmas World. The next chapter involves Santa’s capture and Krampus taking the Trade Hub Snow Globe; that trading unlock is scheduled for December 19.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Has Been Confirmed?</h2><p>The release window comes from the Roblox listing and its published transcripts. Live content below is cross-checked against community guides; no direct in-game session was used for this review.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Wrath of Krampus confirmed details</caption><thead><tr><th scope="col" className="p-3">Detail</th><th scope="col" className="p-3">Status</th></tr></thead><tbody>{confirmed.map(([detail, status]) => <tr key={detail} className="border-t border-border"><th scope="row" className="p-3">{detail}</th><td className="p-3">{status}</td></tr>)}</tbody></table></div></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Christmas World</h2><p>Enter through the portal at spawn near the Trails Shop. Three biomes are open: Nutcracker Kingdom, Candy Cane Forest and Christmas Village. Community guides record 18 nest pets across these zones. Defeat Christmas monsters for Cursed Bells; exact Bells per kill differ between reports. Flint’s Mine provides a separate Candy Cane currency through mining and exchanges.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Christmas World Rewards and Exchanges</h2><p>The <Link href="/eggs/christmas-egg/" className="seo-link">Christmas Egg</Link> costs 1,500 Cursed Bells at the Christmas Crate / event menu. The separate Frosted Sovereign Egg unlocks after 500,000 total Bells earned; reported progress counts Bells already spent. It yields the Divine Frosted Sovereign, listed at $27B/s base income.</p><p>Flint’s Exchange lists <Link href="/mutations/candycane/" className="seo-link">Candycane Mutation</Link> for 3,000 Candy Canes, with reported 100% application chance and ×3 income. The Advent Calendar offers 14 daily rewards; check the current tile and countdown for your next claim.</p><p>The next <Link href="/guide/trading/" className="seo-link">Trading and Trade Hub update</Link> is scheduled for December 19 at 15:00 UTC. It is not part of today’s live trading functionality.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Is Not Announced Yet?</h2><p>The full Trade Hub rules, fees, item eligibility and detailed Krampus fight mechanics remain unannounced. The listing’s end date does not establish a content removal date. Follow the current event countdown rather than assuming rewards disappear on December 16.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>How to Play Wrath of Krampus</h2><p>Open the live Christmas Event menu and check your current reward progress. Keep Cursed Bells and Candy Canes separate from older resources. If you still have Scrap or Bounty DNA, check whether <Link href="/eggs/bounty-egg/" className="seo-link">Gunner&apos;s Workbench</Link> is still open.</p></section>
    <aside className="space-y-3 rounded-xl border border-border p-4 text-sm"><p>Sources checked December 13, 2026. Follow current in-game notices for changes.</p><div className="flex flex-wrap gap-4"><a className="seo-link" href="https://www.roblox.com/events/2224579986505990925">Roblox event listing</a><a className="seo-link" href="https://eggping.com/updates/17-wrath-of-krampus">Listing transcript and release time</a><a className="seo-link" href="https://timesaver.gg/blog/steal-an-egg-wrath-of-krampus">Live content report</a><a className="seo-link" href="https://stealegg.com/en/updates/wrath-of-krampus/">Christmas World and exchange reference</a><a className="seo-link" href="https://stealaneggindex.com/updates">Listing window reference</a></div></aside>
  </ExpansionPage>;
}
