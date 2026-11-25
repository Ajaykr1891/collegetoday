import type { Block } from "@/data/blog";

/** Renders structured article blocks using the shared `.prose-ct` typography. */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "p") return <p key={i}>{b.text}</p>;
        return (
          <ul key={i}>
            {b.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        );
      })}
    </>
  );
}
