import { PlannerLinks } from "@/app/apps/2027-yearly-planner/feature";
import { name as visionName, path as visionPath, support } from "@/app/apps/vision-board-2027/info";
import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="mx-auto max-w-[1320px] border-t border-white/15 px-5 py-10 text-sm md:px-10">
      <nav aria-label="Apps and policies" className="flex flex-wrap justify-between gap-6">
        <Link href="/" className="text-xl font-bold tracking-tight">Amatech</Link>
        {["Christmas Jigsaw", "Drop Jigsaw Solitaire", visionName].map((name) => {
          const href = name === visionName ? visionPath : "/apps/" + name.toLowerCase().replaceAll(" ", "-");
          return (
            <div key={name} className="flex flex-wrap items-center gap-x-5">
              <Link className="py-3 font-bold hover:underline" href={href}>{name}</Link>
              <Link className="py-3 hover:underline" href={href + "/privacy"} aria-label={name + " Privacy Policy"}>Privacy Policy</Link>
              <Link className="py-3 hover:underline" href={href + "/terms"} aria-label={name + " Terms of Use"}>Terms of Use</Link>
              <Link className="py-3 hover:underline" href={name === visionName ? support : href + "/support"} aria-label={name + " Support"}>Support</Link>
            </div>
          );
        })}
        <PlannerLinks />
      </nav>
    </footer>
  );
}
