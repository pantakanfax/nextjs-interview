import { Loading } from "@/components/Loading";
import { PageHeader } from "@/components/PageHeader";

export default function UsersLoading() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        description="กำลังโหลดรายชื่อผู้ใช้งานจาก Reqres API"
        title="ผู้ใช้งาน"
      />

      <div className="mt-8">
        <Loading label="กำลังโหลดรายชื่อผู้ใช้งาน..." />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            className="h-36 animate-pulse rounded-md border border-slate-200 bg-white p-5 shadow-sm"
            key={index}
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200" />
              <div className="flex-1 space-y-3">
                <div className="h-4 w-2/3 rounded bg-slate-200" />
                <div className="h-3 w-full rounded bg-slate-100" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="h-7 w-24 rounded-md bg-slate-100" />
              <div className="h-4 w-12 rounded bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
