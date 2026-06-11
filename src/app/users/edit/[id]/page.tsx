import { notFound } from "next/navigation";

import { ErrorMessage } from "@/components/ErrorMessage";
import { PageHeader } from "@/components/PageHeader";
import { api, ApiError } from "@/lib/api";
import type { UserFormValues, UserResponse } from "@/types/user";

import { EditUserForm } from "./EditUserForm";

export const dynamic = "force-dynamic";

type EditUserPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditUserPage({ params }: EditUserPageProps) {
  const { id } = await params;
  const userResult = await getUserFormValues(id);

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        description={`แก้ไขข้อมูลผู้ใช้งาน #${id} และบันทึกผ่าน Reqres API`}
        title="แก้ไขผู้ใช้งาน"
      />

      {userResult.ok ? (
        <EditUserForm initialValues={userResult.values} userId={id} />
      ) : (
        <div className="mt-8">
          <ErrorMessage message={userResult.message} />
        </div>
      )}
    </section>
  );
}

async function getUserFormValues(
  id: string,
): Promise<
  | {
      ok: true;
      values: UserFormValues;
    }
  | {
      message: string;
      ok: false;
    }
> {
  try {
    const response = await api.get<UserResponse>(`/users/${id}`);

    return {
      ok: true,
      values: {
        job: "ผู้ใช้งาน",
        name: `${response.data.first_name} ${response.data.last_name}`,
      },
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    return {
      message:
        error instanceof Error
          ? error.message
          : "ไม่สามารถโหลดข้อมูลผู้ใช้งานได้",
      ok: false,
    };
  }
}
