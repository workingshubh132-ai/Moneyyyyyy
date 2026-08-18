export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function ensureUniqueSlug(
  base: string,
  slugTaken: (slug: string) => Promise<boolean>,
): Promise<string> {
  const baseSlug = slugify(base) || "lead";
  let candidate = baseSlug;
  let suffix = 2;
  while (await slugTaken(candidate)) {
    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}
