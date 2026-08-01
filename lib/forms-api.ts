export function getFormsApiBase(): string {
  const raw = process.env.NEXT_PUBLIC_FORMS_API_URL?.trim() ?? ""
  return raw.replace(/\/$/, "")
}

export class FormsApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = "FormsApiError"
    this.status = status
  }
}

export async function postForm(path: string, body: unknown): Promise<void> {
  const base = getFormsApiBase()
  if (!base) {
    throw new FormsApiError(
      "Form submissions are not configured (set NEXT_PUBLIC_FORMS_API_URL).",
      503
    )
  }

  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    let detail = ""
    try {
      const j = await res.json()
      if (j?.error && typeof j.error === "string") detail = `: ${j.error}`
    } catch {
      /* ignore */
    }
    throw new FormsApiError(`Request failed (${res.status})${detail}`, res.status)
  }
}
