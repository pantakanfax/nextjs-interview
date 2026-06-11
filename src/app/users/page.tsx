import Link from "next/link";

import { ErrorMessage } from "@/components/ErrorMessage";
import { PageHeader } from "@/components/PageHeader";
import { UserCard } from "@/components/UserCard";
import { api } from "@/lib/api";
import type { ReqresUser, UserPreview, UsersResponse } from "@/types/user";

export const dynamic = "force-dynamic";

type UsersPageProps = {
  searchParams: Promise<{
    page?: string | string[];
  }>;
};

type UsersSuccess = {
  ok: true;
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  users: UserPreview[];
};

type UsersFailure = {
  message: string;
  ok: false;
};

function mapReqresUserToPreview(user: ReqresUser): UserPreview {
  return {
    email: user.email,
    id: String(user.id),
    initials: `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`,
    name: `${user.first_name} ${user.last_name}`,
    role: "ผู้ใช้งาน",
  };
}

function getPageParam(page: string | string[] | undefined) {
  const value = Array.isArray(page) ? page[0] : page;
  const pageNumber = Number(value ?? "1");

  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    return 1;
  }

  return pageNumber;
}

  export default async function UsersPage({ searchParams }: UsersPageProps) {

  
  const { page } = await searchParams;
  const currentPage = getPageParam(page);
  const usersResult = await getUsers(currentPage);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        description="รายชื่อผู้ใช้งานที่ดึงข้อมูลจาก Reqres API พร้อมการแบ่งหน้า"
        title="ผู้ใช้งาน"
      />

      {usersResult.ok ? (
        <>
          <div className="mt-8 flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              ทั้งหมด{" "}
              <span className="font-semibold text-slate-950">
                {usersResult.total}
              </span>{" "}
              คน
            </p>
            <p>
              หน้า{" "}
              <span className="font-semibold text-slate-950">
                {usersResult.page}
              </span>{" "}
              จาก{" "}
              <span className="font-semibold text-slate-950">
                {usersResult.totalPages}
              </span>
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {usersResult.users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              aria-disabled={usersResult.page <= 1}
              className={`inline-flex h-11 items-center justify-center rounded-md border px-5 text-sm font-semibold transition ${
                usersResult.page <= 1
                  ? "pointer-events-none border-slate-200 bg-slate-100 text-slate-400"
                  : "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
              }`}
              href={`/users?page=${Math.max(1, usersResult.page - 1)}`}
            >
              ก่อนหน้า
            </Link>

            <Link
              aria-disabled={usersResult.page >= usersResult.totalPages}
              className={`inline-flex h-11 items-center justify-center rounded-md border px-5 text-sm font-semibold transition ${
                usersResult.page >= usersResult.totalPages
                  ? "pointer-events-none border-slate-200 bg-slate-100 text-slate-400"
                  : "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
              }`}
              href={`/users?page=${Math.min(
                usersResult.totalPages,
                usersResult.page + 1,
              )}`}
            >
              ถัดไป
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-8">
          <ErrorMessage message={usersResult.message} />
        </div>
      )}
    </section>
  );
}

async function getUsers(page: number): Promise<UsersSuccess | UsersFailure> {
  try {


    const response = await api.get<UsersResponse>(`/users?page=${page}`);

    return {
      ok: true,
      page: response.page,
      perPage: response.per_page,
      total: response.total,
      totalPages: response.total_pages,
      users: response.data.map(mapReqresUserToPreview),
    };
  } catch (error) {
    return {
      message:
        error instanceof Error
          ? error.message
          : "ไม่สามารถโหลดรายชื่อผู้ใช้งานได้",
      ok: false,
    };
  }
}
