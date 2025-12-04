export function generateBoxId(categoryPrefix: string, number: number): string {
  return `${categoryPrefix}-${String(number).padStart(2, "0")}`;
}

export function generateItemId(number: number): string {
  return `ITEM-${String(number).padStart(4, "0")}`;
}

export function generateQrUrl(type: "box" | "item", id: string, baseUrl: string): string {
  return `${baseUrl}/${type}/${id}`;
}
