export const scenes = [
  { id: "workspace", label: "Dev Desk" },
  { id: "servers", label: "Server Rack" },
  { id: "git", label: "Git Flow" },
] as const;

export type SceneMode = (typeof scenes)[number]["id"];

export const layers = [
  { name: "Web", detail: "Next.js · React · TypeScript", color: "#22d3ee" },
  { name: "API", detail: "Node.js · Express · Spring Boot", color: "#a78bfa" },
  { name: "Data", detail: "PostgreSQL · MongoDB", color: "#34d399" },
];

// An illustrative branch graph, independent of the working repository.
export const branches = [
  { name: "main", detail: "git switch main", color: "#22d3ee" },
  { name: "feature", detail: "git switch -c feature", color: "#a78bfa" },
  { name: "fix", detail: "git switch -c fix", color: "#34d399" },
];

export interface Selection {
  selected: number;
  onSelect: (index: number) => void;
}
