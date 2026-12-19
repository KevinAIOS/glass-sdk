import type {MiniappSession} from "../session"

export interface CreateExperience {
  /** Stable key in this Mini App, distinct from the display name in EXPERIENCE.yaml. */
  name: string
  files: Record<string, string>
  /** Base64 without a data: prefix, e.g. icon.png and code/phone.zip. */
  binaryFiles?: Record<string, string>
}

export interface CreatedExperience {
  slug: string
  /** False for a repeated key. The original package and user settings are preserved. */
  created: boolean
}

export class ExperiencesModule {
  constructor(private readonly session: MiniappSession) {}

  /** Add to My Experiences on the current phone, without enabling it or granting permissions. */
  async create(input: CreateExperience, baseUrl: string): Promise<CreatedExperience> {
    const response = await this.session.auth.fetch(baseUrl.replace(/\/+$/, "") + "/api/v1/phone/apps/experiences", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(input),
    })
    const body = await response.json().catch(() => null)
    if (!response.ok) {
      throw new Error(typeof body?.detail === "string" ? body.detail : "EXPERIENCE_CREATE_HTTP_" + response.status)
    }
    if (typeof body?.slug !== "string" || typeof body.created !== "boolean") {
      throw new Error("INVALID_EXPERIENCE_RECEIPT")
    }
    return {slug: body.slug, created: body.created}
  }
}
