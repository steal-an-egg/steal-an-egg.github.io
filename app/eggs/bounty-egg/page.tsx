import Link from "next/link";
import { ExpansionPage, guideSectionHeading } from "@/components/steal-an-egg/ExpansionPage";
import { buildMetadata } from "@/lib/seo";

const pathname = "/eggs/bounty-egg/";
const title = "Steal an Egg Bounty Egg – How to Get & Bounty DNA Cost";
const description = "Learn how to get the Bounty Egg in Steal an Egg, its Bounty DNA cost, Gunner's Workbench source, hatch information, and current event availability.";
export const metadata = buildMetadata({ title, description, pathname });

const hatchPool = [
  ["Sludeskipper", "Mythic", "41%"],
  ["Shroom Crab", "Cosmic", "27%"],
  ["Stormbeak", "Cosmic", "22%"],
  ["Volt Platypus", "Secret", "8.9%"],
  ["Project Nemesis", "Eternal", "1%"],
  ["Titan Zero", "Divine", "0.1%"],
];

export default function Page() {
  return <ExpansionPage title={"Steal an Egg Bounty Egg Guide"} description={description} pathname={pathname}
    crumbs={[{"label": "Eggs", "href": "/eggs/"}, {"label": "Bounty Egg"}]}
    summary={"Steal an Egg Bounty Egg is a limited-time egg from Update 16, the Gunner the Bounty Hunter update. It costs 200 Bounty DNA at Gunner's Workbench and holds six pets, topped by the Divine Titan Zero."}
    lead={<dl className="grid gap-4 sm:grid-cols-2"><div><dt className="text-sm text-muted-foreground">Source</dt><dd className="mt-1 font-semibold text-foreground">Gunner&apos;s Workbench</dd></div><div><dt className="text-sm text-muted-foreground">Cost</dt><dd className="mt-1 font-semibold text-foreground">200 Bounty DNA</dd></div><div><dt className="text-sm text-muted-foreground">Update / event</dt><dd className="mt-1 font-semibold text-foreground">Update 16 · A Strange Chill</dd></div><div><dt className="text-sm text-muted-foreground">Availability, checked Dec 9</dt><dd className="mt-1 font-semibold text-foreground">Limited time · end not confirmed</dd></div></dl>}
    faqTitle={"Bounty Egg FAQ"}
    faqs={[{"question": "How much does Bounty Egg cost?", "answer": "200 Bounty DNA per egg."}, {"question": "Where do I get Bounty Egg?", "answer": "At Gunner's Workbench, added in Update 16."}, {"question": "What currency does Bounty Egg use?", "answer": "Bounty DNA. Scrap is a separate currency for Wanted Mutation and the Classified items."}, {"question": "How do I get Bounty DNA?", "answer": "Defeat the bounty bosses in Snowstorm bunkers and complete their bounty board milestones."}, {"question": "What pets hatch from Bounty Egg?", "answer": "Sludeskipper, Shroom Crab, Stormbeak, Volt Platypus, Project Nemesis and Titan Zero."}, {"question": "Is Bounty Egg limited?", "answer": "Yes, it is listed as a limited-time Update 16 egg. An exact removal date has not been announced."}]}
    related={[{"href": "/mutations/wanted/", "label": "Wanted Mutation from the same Workbench"}, {"href": "/updates/wrath-of-krampus/", "label": "Wrath of Krampus: next update"}, {"href": "/eggs/all-eggs/", "label": "All Eggs"}, {"href": "/pets/", "label": "Pet database"}]}
  >
    <section className="space-y-3"><h2 className={guideSectionHeading}>How to Get Bounty Egg</h2><p>Earn Bounty DNA by defeating bounty bosses during Snowstorms, then open Gunner&apos;s Workbench and buy the Bounty Egg for 200 Bounty DNA. Hatch it like any other egg you own. The Workbench arrived with Update 16, Gunner the Bounty Hunter, listed on Roblox as A Strange Chill.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>How to Get Bounty DNA</h2><p>A Snowstorm starts every 30 minutes, at :00 and :30, and lasts about five minutes. It exposes hidden bunkers. Defeat the bounty boss inside for Bounty DNA. Each boss has a bounty board milestone; current guides report 50 to 75 DNA per completed entry, with harder bosses paying more. Breaking crates gives Scrap, not Bounty DNA.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Bounty Egg Cost</h2><p>One Bounty Egg costs 200 Bounty DNA. Do not confuse it with the <Link href="/mutations/wanted/" className="seo-link">Wanted Mutation</Link>, which also costs 200 but is paid in Scrap. Early guides used the names Energy Cores and Microchips; check the label before buying.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>What Can Hatch From Bounty Egg?</h2><p>Current references list six pets with these hatch chances. Titan Zero&apos;s 0.1% rate is reported as checked in game.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Bounty Egg hatch pool</caption><thead><tr><th scope="col" className="p-3">Pet</th><th scope="col" className="p-3">Rarity</th><th scope="col" className="p-3">Reported chance</th></tr></thead><tbody>{hatchPool.map(([pet, rarity, chance]) => <tr key={pet} className="border-t border-border"><td className="p-3">{pet}</td><td className="p-3">{rarity}</td><td className="p-3">{chance}</td></tr>)}</tbody></table></div><p>Acid Raptor is not in this pool. Guides list it as a separate reward for claiming 100 bounties.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Is Bounty Egg Limited?</h2><p>The Update 16 announcement calls it a limited-time Bounty Egg. Update 16&apos;s event listing runs until December 10, 06:00 UTC, but no source confirms when the Workbench closes. Check that it is still open before planning more boss runs.</p></section>
    <section className="space-y-3"><h2 className={guideSectionHeading}>Is Bounty Egg Worth It?</h2><p>In current Workbench listings, Bounty Egg is the only item priced in Bounty DNA, so buying it does not cost you another Workbench reward. Most hatches will be Mythic or Cosmic. The Secret, Eternal and Divine results are what make extra boss runs worth it, and none is guaranteed.</p></section>
    <aside className="space-y-3 rounded-xl border border-border p-4 text-sm"><p>Sources checked December 9, 2026. Follow current in-game notices for changes.</p><div className="flex flex-wrap gap-4"><a className="seo-link" href="https://eggping.com/eggs/bounty-egg">Bounty Egg pool and price</a><a className="seo-link" href="https://eggping.com/updates/16-a-strange-chill">Update 16 Workbench reference</a><a className="seo-link" href="https://holdtoreset.com/steal-an-egg-gunner-the-bounty-hunter-update-16-guide/">Gunner update guide</a></div></aside>
  </ExpansionPage>;
}
