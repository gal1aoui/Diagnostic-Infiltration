import { Check } from "@phosphor-icons/react/dist/ssr";

type MarkdownProseProps = {
  content: string;
  className?: string;
};

type Block =
  | { id: string; type: "heading"; level: 2 | 3; text: string }
  | { id: string; type: "paragraph"; text: string }
  | { id: string; type: "list"; ordered: boolean; items: string[] };

function flushParagraph(
  blocks: Block[],
  lines: string[],
  nextBlockId: () => string,
) {
  if (lines.length === 0) return;
  blocks.push({ id: nextBlockId(), type: "paragraph", text: lines.join(" ") });
  lines.length = 0;
}

function parseMarkdown(content: string) {
  const blocks: Block[] = [];
  const paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let blockCount = 0;
  const nextBlockId = () => `md-block-${blockCount++}`;

  function flushList() {
    if (!list) return;
    blocks.push({
      id: nextBlockId(),
      type: "list",
      ordered: list.ordered,
      items: list.items,
    });
    list = null;
  }

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph(blocks, paragraph, nextBlockId);
      flushList();
      continue;
    }

    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      flushParagraph(blocks, paragraph, nextBlockId);
      flushList();
      blocks.push({
        id: nextBlockId(),
        type: "heading",
        level: heading[1].length as 2 | 3,
        text: heading[2],
      });
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph(blocks, paragraph, nextBlockId);
      const isOrdered = Boolean(ordered);
      if (!list || list.ordered !== isOrdered) {
        flushList();
        list = { ordered: isOrdered, items: [] };
      }
      list.items.push((unordered?.[1] ?? ordered?.[1] ?? "").trim());
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph(blocks, paragraph, nextBlockId);
  flushList();

  return blocks;
}

function formatInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  let strongCount = 0;

  return parts.map((part) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      strongCount += 1;
      return (
        <strong
          key={`strong-${strongCount}-${part}`}
          className="font-semibold text-foreground"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}

export function MarkdownProse({ content, className }: MarkdownProseProps) {
  const blocks = parseMarkdown(content);

  return (
    <div className={className}>
      {blocks.map((block) => {
        if (block.type === "heading") {
          const Heading = block.level === 2 ? "h2" : "h3";
          return (
            <Heading
              key={block.id}
              className={
                block.level === 2
                  ? "mt-10 text-2xl font-semibold tracking-tight text-foreground first:mt-0"
                  : "mt-7 text-lg font-semibold tracking-tight text-foreground"
              }
            >
              {block.text}
            </Heading>
          );
        }

        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List
              key={block.id}
              className={
                block.ordered
                  ? "mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground"
                  : "mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground"
              }
            >
              {block.items.map((item) => (
                <li
                  key={item}
                  className={block.ordered ? "" : "flex items-start gap-2"}
                >
                  {!block.ordered && (
                    <Check
                      size={14}
                      weight="bold"
                      className="mt-1 shrink-0 text-accent"
                    />
                  )}
                  <span>{formatInline(item)}</span>
                </li>
              ))}
            </List>
          );
        }

        return (
          <p
            key={block.id}
            className="mt-4 text-sm leading-7 text-muted-foreground"
          >
            {formatInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
