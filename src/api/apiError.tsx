import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

export class ApiError extends Error {
  errors: Record<string, string | string[]>;
  constructor(errors: Record<string, string | string[]>) {
    super("API error");
    this.errors = errors;
  }
}

export async function parseResponse(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(
      data.errors ?? { server: `Xatolik: ${response.status}` },
    );
  }
  return data;
}

export function showServerErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: Path<T>[],
) {
  if (!(error instanceof ApiError)) {
    setError("root", { message: "Serverga ulanib bo‘lmadi" });
    return;
  }
  Object.entries(error.errors).forEach(([key, value]) => {
    const message = ([] as string[]).concat(value).join(", ");
    const field = fields.find((f) => f === key);
    if (field) setError(field, { message });
    else setError("root", { message: `${key}: ${message}` });
  });
}
