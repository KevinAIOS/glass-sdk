import type { MiniappSession } from "../session";
export interface CreateExperience {
    /** Stable key in this Mini App, distinct from the display name in EXPERIENCE.yaml. */
    name: string;
    files: Record<string, string>;
    /** Base64 without a data: prefix, e.g. icon.png and code/phone.zip. */
    binaryFiles?: Record<string, string>;
}
export interface CreatedExperience {
    slug: string;
    /** False for a repeated key. The original package and user settings are preserved. */
    created: boolean;
}
export declare class ExperiencesModule {
    private readonly session;
    constructor(session: MiniappSession);
    /** Add to My Experiences on the current phone, without enabling it or granting permissions. */
    create(input: CreateExperience, baseUrl: string): Promise<CreatedExperience>;
}
