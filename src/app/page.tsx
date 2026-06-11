import Link from "next/link";

import { PageHeader } from "@/components/PageHeader";

export default function HomePage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
      <div className="flex flex-col justify-center">
        <PageHeader
          description="โครงเริ่มต้นสำหรับแบบทดสอบสัมภาษณ์ Frontend มีหน้าล็อกอิน สมัครสมาชิก รายชื่อผู้ใช้งาน และแก้ไขผู้ใช้งาน ก่อนเชื่อมต่อ API จริงในขั้นถัดไป"
          title="ระบบจัดการผู้ใช้งาน"
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex h-11 items-center justify-center rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            href="/users"
          >
            ดูผู้ใช้งาน
          </Link>
          <Link
            className="inline-flex h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
            href="/login"
          >
            เข้าสู่ระบบ
          </Link>
        </div>
      </div>
    </section>
  );
}
