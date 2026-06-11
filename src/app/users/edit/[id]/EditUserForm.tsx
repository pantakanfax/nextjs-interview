"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";

import { Button } from "@/components/Button";
import { ErrorMessage } from "@/components/ErrorMessage";
import { api } from "@/lib/api";
import type {
  UpdateUserRequest,
  UpdateUserResponse,
  UserFormValues,
} from "@/types/user";

type EditUserFormProps = {
  initialValues: UserFormValues;
  userId: string;
};

type FormStatus =
  | {
      message: string;
      type: "error" | "success";
    }
  | null;

export function EditUserForm({ initialValues, userId }: EditUserFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialValues.name);
  const [job, setJob] = useState(initialValues.job);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (!showSuccessModal) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      router.push("/users");
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [router, showSuccessModal]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedJob = job.trim();

    if (!trimmedName) {
      setStatus({
        message: "กรุณากรอกชื่อผู้ใช้งาน",
        type: "error",
      });
      setIsSubmitting(false);
      return;
    }

    if (!trimmedJob) {
      setStatus({
        message: "กรุณากรอกตำแหน่งงาน",
        type: "error",
      });
      setIsSubmitting(false);
      return;
    }

    const payload: UpdateUserRequest = {
      job: trimmedJob,
      name: trimmedName,
    };

    try {
      const response = await api.put<UpdateUserResponse>(
        `/users/${userId}`,
        payload,
      );

      setStatus({
        message: `บันทึกข้อมูลสำเร็จ เวลาอัปเดต: ${new Date(
          response.updatedAt,
        ).toLocaleString("th-TH")}`,
        type: "success",
      });
      setShowSuccessModal(true);
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "ไม่สามารถบันทึกข้อมูลผู้ใช้งานได้",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form
        className="mt-8 space-y-5 rounded-md border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={handleSubmit}
      >
        {status?.type === "error" ? (
          <ErrorMessage message={status.message} />
        ) : null}

        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="name"
          >
            ชื่อ
          </label>
          <input
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            id="name"
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="กรอกชื่อ-นามสกุล"
            required
            type="text"
            value={name}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="job"
          >
            ตำแหน่งงาน
          </label>
          <input
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            id="job"
            name="job"
            onChange={(event) => setJob(event.target.value)}
            placeholder="กรอกตำแหน่งงาน"
            required
            type="text"
            value={job}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            disabled={isSubmitting || showSuccessModal}
            type="submit"
          >
            {isSubmitting ? "กำลังบันทึก..." : "บันทึกการเปลี่ยนแปลง"}
          </Button>
          <Link
            className="inline-flex h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 sm:w-auto"
            href="/users"
          >
            ยกเลิก
          </Link>
        </div>
      </form>

      {showSuccessModal ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4"
          role="dialog"
        >
          <div className="w-full max-w-md rounded-md bg-white p-6 text-center shadow-xl">
            <h2 className="text-xl font-semibold text-slate-950">
              บันทึกข้อมูลสำเร็จ
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              ระบบจะพากลับไปยังหน้าผู้ใช้งานภายใน 3 วินาที
            </p>
            {status?.type === "success" ? (
              <p className="mt-4 rounded-md bg-teal-50 p-3 text-sm text-teal-800">
                {status.message}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
