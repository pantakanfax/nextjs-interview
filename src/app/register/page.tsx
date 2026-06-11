"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/Button";
import { ErrorMessage } from "@/components/ErrorMessage";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/lib/api";
import type { RegisterRequest, RegisterResponse } from "@/types/user";

type RegisterStatus =
  | {
      message: string;
      type: "error" | "success";
    }
  | null;

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<RegisterStatus>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!isValidEmail(trimmedEmail)) {
      setStatus({
        message: "กรุณากรอกอีเมลให้ถูกต้อง",
        type: "error",
      });
      setIsSubmitting(false);
      return;
    }

    if (trimmedPassword.length < 4) {
      setStatus({
        message: "กรุณากรอกรหัสผ่านอย่างน้อย 4 ตัวอักษร",
        type: "error",
      });
      setIsSubmitting(false);
      return;
    }

    const payload: RegisterRequest = {
      email: trimmedEmail,
      password: trimmedPassword,
    };

    try {
      const response = await api.post<RegisterResponse>("/register", payload);

      setStatus({
        message: `สมัครสมาชิกสำเร็จ ID: ${response.id}, token: ${response.token}`,
        type: "success",
      });
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "ไม่สามารถสมัครสมาชิกได้",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        description="สร้างบัญชีใหม่ ระบบจะส่งข้อมูลไปยัง Reqres API"
        title="สมัครสมาชิก"
      />

      <form
        className="mt-8 space-y-5 rounded-md border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={handleSubmit}
      >
        {status?.type === "error" ? (
          <ErrorMessage message={status.message} />
        ) : null}

        {status?.type === "success" ? (
          <div className="rounded-md border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
            {status.message}
          </div>
        ) : null}

        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="email"
          >
            อีเมล
          </label>
          <input
            autoComplete="email"
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            id="email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="eve.holt@reqres.in"
            required
            type="email"
            value={email}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="password"
          >
            รหัสผ่าน
          </label>
          <input
            autoComplete="new-password"
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            id="password"
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="pistol"
            required
            type="password"
            value={password}
          />
        </div>

        <Button
          className="w-full"
          disabled={isSubmitting}
          type="submit"
          variant="secondary"
        >
          {isSubmitting ? "กำลังสร้างบัญชี..." : "สร้างบัญชี"}
        </Button>

        <p className="text-center text-sm text-slate-600">
          มีบัญชีอยู่แล้ว?{" "}
          <Link className="font-semibold text-teal-700" href="/login">
            เข้าสู่ระบบ
          </Link>
        </p>
      </form>
    </section>
  );
}
