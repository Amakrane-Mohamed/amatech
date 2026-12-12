import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="mx-auto max-w-[1320px] border-t border-white/15 px-5 py-10 text-sm md:px-10">
      <nav aria-label="App policies" className="flex flex-wrap justify-between gap-6">
        <Link href="/" className="text-xl font-bold tracking-tight">Amatech</Link>
        {["Christmas Jigsaw", "Drop Jigsaw Solitaire"].map((name) => {
          const href = "/apps/" + name.toLowerCase().replaceAll(" ", "-");
          return (
            <div key={name} className="flex flex-wrap items-center gap-x-5">
              <Link className="py-3 font-bold hover:underline" href={href}>{name}</Link>
              <Link className="py-3 hover:underline" href={href + "/privacy"} aria-label={name + " Privacy Policy"}>Privacy Policy</Link>
              <Link className="py-3 hover:underline" href={href + "/terms"} aria-label={name + " Terms of Use"}>Terms of Use</Link>
              <Link className="py-3 hover:underline" href={href + "/support"} aria-label={name + " Support"}>Support</Link>
            </div>
          );
        })}
      </nav>
    </footer>
  );
}
