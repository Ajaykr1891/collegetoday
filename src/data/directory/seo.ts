import type { Metadata } from "next";
import { isIndexable } from "./queries";
import type { DirectoryCollege } from "@/types/directory";

/**
 * Metadata for every directory page: unique title and description, a canonical address, and
 * `noindex` unless the page has enough real, verified records (see `isIndexable`).
 * While the directory only holds DEMO records, nothing here is offered to search engines.
 */
export function directoryMetadata({
  title,
  description,
  path,
  items,
}: {
  title: string;
  description: string;
  path: string;
  items: DirectoryCollege[];
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: isIndexable(items) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title, description, url: path, type: "website" },
  };
}
