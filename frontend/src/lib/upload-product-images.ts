const API_URL = (
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "http://localhost:3101/graphql"
).replace(/\/graphql$/, "");

export async function uploadProductImages(files: File[]): Promise<string[]> {
  const body = new FormData();
  files.forEach((file) => body.append("files", file));

  const response = await fetch(`${API_URL}/storage/upload`, {
    method: "POST",
    body,
    credentials: "include",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !Array.isArray(data?.keys)) {
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : data?.message;

    throw new Error(message ?? "Не удалось загрузить изображения");
  }

  return data.keys as string[];
}
