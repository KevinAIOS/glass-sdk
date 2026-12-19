export class ExperiencesModule {
    constructor(session) {
        this.session = session;
    }
    /** Add to My Experiences on the current phone, without enabling it or granting permissions. */
    async create(input, baseUrl) {
        const response = await this.session.auth.fetch(baseUrl.replace(/\/+$/, "") + "/api/v1/phone/apps/experiences", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
        });
        const body = await response.json().catch(() => null);
        if (!response.ok) {
            throw new Error(typeof body?.detail === "string" ? body.detail : "EXPERIENCE_CREATE_HTTP_" + response.status);
        }
        if (typeof body?.slug !== "string" || typeof body.created !== "boolean") {
            throw new Error("INVALID_EXPERIENCE_RECEIPT");
        }
        return { slug: body.slug, created: body.created };
    }
}
