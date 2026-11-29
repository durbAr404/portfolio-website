/**
 * Renders the content blocks of a case study (headings, text, lists, images
 * and other sections) from the blocks array of each project in src/content/projects.ts.
 */
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Flow } from "@/components/ui/Flow";
import type { ProjectBlock } from "@/content/types";
import styles from "./Blocks.module.css";

function Block({ block }: { block: ProjectBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="prose measure">
          {block.paragraphs.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      );
    case "cta":
      return (
        <p className="prose measure">
          {block.text}{" "}
          <Link href={block.link.href} className="link">
            {block.link.label} <Arrow size={14} />
          </Link>
        </p>
      );    
    case "list":
      return (
        <ul className={styles.list}>
          {block.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "definitions":
      return (
        <dl className={styles.defs} data-reveal="stagger">
          {block.items.map((d) => (
            <div key={d.term} className={styles.def}>
              <dt>{d.term}</dt>
              <dd>{d.detail}</dd>
            </div>
          ))}
        </dl>
      );
    case "stack":
      return (
        <dl className={styles.stack}>
          {block.groups.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>
                <ul role="list" className="chips">
                  {g.items.map((i) => (
                    <li key={i} className="chip">
                      {i}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      );
    case "architecture":
      return (
        <div className={styles.arch}>
          <Flow steps={block.steps} caption={block.caption} layout="column" />
        </div>
      );
    case "table":
      return (
        <div className={styles.tableWrap}>
          <table className={`${styles.table} ${block.columns.length > 2 ? styles.compare : ""}`}>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.columns.map((col, i) =>
                  col ? (
                    <th key={i} scope="col">{col}</th>
                  ) : (
                    <td key={i} />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note && <p className={styles.tableNote}>{block.note}</p>}
        </div>
      );
    case "note":
      return (
        <p className={styles.note} role="note">
          {block.text}
        </p>
      );
    case "image":
      return (
        <figure className={styles.figure}>
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(min-width: 64rem) 60vw, 100vw"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
  }
}

export function Blocks({ blocks }: { blocks: ProjectBlock[] }) {
  return (
    <div className={styles.blocks}>
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}
