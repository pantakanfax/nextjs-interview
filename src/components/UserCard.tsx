import Link from "next/link";

import type { UserPreview } from "@/types/user";

type UserCardProps = {
  user: UserPreview;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800"
        >
          {user.initials}
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-slate-950">
            {user.name}
          </h2>
          <p className="truncate text-sm text-slate-500">{user.email}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-600">
          {user.role}
        </span>
        <Link
          className="font-semibold text-teal-700 transition hover:text-teal-900"
          href={`/users/edit/${user.id}`}
        >
          แก้ไข
        </Link>
      </div>
    </article>
  );
}
