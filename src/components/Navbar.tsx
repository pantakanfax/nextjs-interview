import Link from "next/link";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/login", label: "เข้าสู่ระบบ" },
  { href: "/register", label: "สมัครสมาชิก" },
  { href: "/users", label: "ผู้ใช้งาน" },
];

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
      >
        <Link className="text-lg font-bold text-slate-950" href="/">
          ระบบจัดการผู้ใช้งาน
        </Link>
        <ul className="flex flex-wrap gap-2 text-sm font-medium text-slate-600">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                className="rounded-md px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950"
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
