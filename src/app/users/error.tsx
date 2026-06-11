"use client";

import { useEffect } from "react";

import { ErrorMessage } from "@/components/ErrorMessage";
import { PageHeader } from "@/components/PageHeader";

type UsersErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function UsersError({ error, reset }: UsersErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        description="เกิดปัญหาระหว่างโหลดข้อมูลผู้ใช้งาน"
        title="ผู้ใช้งาน"
      />

      <div className="mt-8 space-y-4">
        <ErrorMessage message="ไม่สามารถแสดงรายชื่อผู้ใช้งานได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง" />
        <button
          className="inline-flex h-11 items-center justify-center rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
          onClick={reset}
          type="button"
        >
          ลองใหม่
        </button>
      </div>
    </section>
  );
}
