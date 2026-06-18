export type ArticleListItem = Omit<
  import("@/types/content").Article,
  "content" | "filePath"
>;
