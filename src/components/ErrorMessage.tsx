type ErrorMessageProps = {
  message: string;
  title?: string;
};

export function ErrorMessage({
  message,
  title = "เกิดข้อผิดพลาด",
}: ErrorMessageProps) {
  return (
    <div
      className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
      role="alert"
    >
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-red-700">{message}</p>
    </div>
  );
}
