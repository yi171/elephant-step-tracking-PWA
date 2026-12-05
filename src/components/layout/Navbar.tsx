import Link from "next/link";

const navItems = [
  { label: "Issue", href: "/issue" },
  { label: "Fieldwork", href: "/fieldwork" },
  { label: "Action", href: "/action" },
  { label: "Platform", href: "/platform" },
  { label: "Collaboration", href: "/collaboration" },
];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-[#1f1a14]/15 px-6 py-5 md:px-12 lg:px-20">
      <Link href="/" className="text-sm font-medium uppercase tracking-[0.3em]">
        Elephant IEx
      </Link>

      <div className="hidden gap-6 text-sm md:flex">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[#4f463b] transition hover:text-[#1f1a14]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}