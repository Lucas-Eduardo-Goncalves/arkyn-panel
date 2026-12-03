import { loader } from "~/main/routes/route.collaborators";

type CollaboratorLoader = Awaited<ReturnType<typeof loader>>;

export type { CollaboratorLoader };
