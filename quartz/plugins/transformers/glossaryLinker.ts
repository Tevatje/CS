import fs from "fs"
import path from "path"
import { Element, ElementContent, Root, Text } from "hast"
import { VFile } from "vfile"
import { HeadingSlugger } from "@quartz-community/utils"
import { QuartzTransformerPlugin } from "../types"
import { FullSlug, slugifyFilePath, FilePath } from "../../util/path"

export interface GlossaryLinkerOptions {
  /** Path to the glossary Markdown file relative to the content directory (default: "Woordenlijst.md") */
  glossaryFile?: string
  /** Minimum character length for auto-linked terms (default: 2, ignores single-letter alphabet headers like `## A`) */
  minTermLength?: number
  /** Skip folder index pages (`index`, `*\/index`) so hub menus stay uncluttered (default: true) */
  skipIndexPages?: boolean
}

interface GlossaryEntry {
  /** Match phrase */
  phrase: string
  /** Canonical anchor slug (used for deduplication so a term and its aliases link at most once per page) */
  anchor: string
  /** Display label of the canonical term */
  heading: string
}

const SKIP_TAGS = new Set([
  "a",
  "button",
  "code",
  "figcaption",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "iframe",
  "kbd",
  "math",
  "pre",
  "samp",
  "script",
  "style",
  "svg",
  "th",
  "var",
])

const SKIP_CLASSES = new Set(["callout-title", "katex", "math", "mermaid", "no-glossary"])
const TABLE_HEADER_WORDS = new Set(["begrip", "term", "woord", "concept"])

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/<!--.*?-->/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .trim()
}

function stripFrontmatter(src: string): string {
  if (!src.startsWith("---")) return src
  const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(src)
  return match ? src.slice(match[0].length) : src
}

function extractTextContent(node: Element | ElementContent): string {
  if (node.type === "text") return node.value
  if (node.type === "element") {
    return node.children.map((c) => extractTextContent(c)).join("")
  }
  return ""
}

function parseGlossaryEntries(
  markdown: string,
  minTermLength: number,
): { entries: GlossaryEntry[]; rowAnchors: Map<string, string> } {
  const body = stripFrontmatter(markdown)
  const lines = body.split(/\r?\n/)
  const slugger = new HeadingSlugger()
  const entriesByPhrase = new Map<string, GlossaryEntry>()
  const rowAnchors = new Map<string, string>()

  let inFence = false
  let currentAnchor: string | null = null
  let currentHeading: string | null = null
  let currentSkipped = false

  const registerPhrase = (raw: string, anchor: string, heading: string) => {
    const clean = stripInlineMarkdown(raw)
      .replace(/^["'“”‘’]+|["'“”‘’]+$/g, "")
      .trim()
    if (clean.length < minTermLength) return
    const key = clean.toLowerCase()
    if (!entriesByPhrase.has(key)) {
      entriesByPhrase.set(key, { phrase: clean, anchor, heading })
    }
  }

  for (const line of lines) {
    const trimmed = line.trim()
    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue

    // 1. Parse Markdown table rows: `| Begrip | Synoniemen | Betekenis |`
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim())
      if (cells.length >= 2) {
        // Skip separator row (`| :--- | :--- | ... |`)
        if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue
        const rawTerm = stripInlineMarkdown(cells[0]!)
        if (!rawTerm || TABLE_HEADER_WORDS.has(rawTerm.toLowerCase())) continue
        if (rawTerm.length < minTermLength) continue

        const anchor = slugger.slug(rawTerm)
        rowAnchors.set(rawTerm.toLowerCase(), anchor)
        registerPhrase(rawTerm, anchor, rawTerm)

        const parenMatch = /^(.+?)\s*\([^)]+\)\s*$/.exec(rawTerm)
        if (parenMatch) {
          registerPhrase(parenMatch[1]!, anchor, rawTerm)
        }

        // Second column = optional comma/semicolon-separated synonyms/variants (when 3+ columns)
        if (cells.length >= 3 && cells[1]) {
          const synCell = stripInlineMarkdown(cells[1])
          if (synCell && synCell !== "-" && synCell !== "—") {
            for (const alias of synCell.split(/[,;]/)) {
              registerPhrase(alias, anchor, rawTerm)
            }
          }
        }
      }
      continue
    }

    // 2. Also support `## Term` / `### Term` headings (skipping headings marked `<!-- no-autolink -->`)
    const headingMatch = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(trimmed)
    if (headingMatch) {
      const level = headingMatch[1]!.length
      const rawHeading = headingMatch[2]!
      const noAutoLink = /<!--\s*no-autolink\s*-->/i.test(rawHeading)
      const cleanHeading = stripInlineMarkdown(rawHeading)
      const anchor = slugger.slug(cleanHeading)

      if ((level === 2 || level === 3) && !noAutoLink && cleanHeading.length >= minTermLength) {
        currentAnchor = anchor
        currentHeading = cleanHeading
        currentSkipped = false

        registerPhrase(cleanHeading, anchor, cleanHeading)

        const parenMatch = /^(.+?)\s*\([^)]+\)\s*$/.exec(cleanHeading)
        if (parenMatch) {
          registerPhrase(parenMatch[1]!, anchor, cleanHeading)
        }
      } else {
        currentAnchor = null
        currentHeading = null
        currentSkipped = true
      }
      continue
    }

    if (!currentAnchor || !currentHeading || currentSkipped) continue

    const cleanLine = trimmed.replace(/^[-*+]\s+/, "")
    const strippedLine = cleanLine
      .replace(/^\*{1,2}|_{1,2}/g, "")
      .replace(/\*{1,2}$|_{1,2}$/g, "")
      .trim()
    const aliasMatch = /^(?:synoniem(?:en)?|ook|alias(?:es)?|variant(?:en)?)\s*:\s*(.+)$/i.exec(
      strippedLine,
    )
    if (aliasMatch) {
      for (const alias of aliasMatch[1]!.split(/[,;]/)) {
        registerPhrase(alias, currentAnchor, currentHeading)
      }
    }
  }

  // Sort longest phrase first so multi-word phrases win over shorter substrings
  const entries = [...entriesByPhrase.values()].sort((a, b) => b.phrase.length - a.phrase.length)
  return { entries, rowAnchors }
}

function hasSkippedClass(node: Element): boolean {
  const cls = node.properties?.className
  if (!cls) return false
  const list = Array.isArray(cls) ? cls.map(String) : String(cls).split(/\s+/)
  return list.some((c) => SKIP_CLASSES.has(c))
}

function injectTableRowIds(node: Root | Element, rowAnchors: Map<string, string>) {
  for (const child of node.children) {
    if (child.type !== "element") continue
    if (child.tagName === "tr") {
      const firstTd = child.children.find(
        (c): c is Element => c.type === "element" && c.tagName === "td",
      )
      if (firstTd) {
        const termKey = extractTextContent(firstTd).trim().toLowerCase()
        const anchor = rowAnchors.get(termKey)
        if (anchor) {
          child.properties = { ...child.properties, id: anchor }
        }
      }
      continue
    }
    injectTableRowIds(child, rowAnchors)
  }
}

function collectExistingGlossaryTargets(
  node: Root | Element,
  glossarySlug: string,
  seen: Set<string>,
) {
  for (const child of node.children) {
    if (child.type !== "element") continue
    if (child.tagName === "a" && typeof child.properties?.href === "string") {
      const href = child.properties.href.toLowerCase()
      const hashIdx = href.indexOf("#")
      if (hashIdx !== -1) {
        const beforeHash = href.slice(0, hashIdx)
        const anchor = decodeURIComponent(href.slice(hashIdx + 1))
        if (beforeHash.endsWith(glossarySlug.toLowerCase())) {
          seen.add(anchor)
        }
      }
    }
    collectExistingGlossaryTargets(child, glossarySlug, seen)
  }
}

export const GlossaryLinker: QuartzTransformerPlugin<GlossaryLinkerOptions> = (userOpts) => {
  const glossaryFile = userOpts?.glossaryFile ?? "Woordenlijst.md"
  const minTermLength = userOpts?.minTermLength ?? 2
  const skipIndexPages = userOpts?.skipIndexPages ?? true

  return {
    name: "GlossaryLinker",
    htmlPlugins(ctx) {
      const contentDir = ctx.argv.directory || "content"
      const absPath = path.resolve(contentDir, glossaryFile)
      if (!fs.existsSync(absPath)) {
        return []
      }

      const rawGlossary = fs.readFileSync(absPath, "utf8")
      const { entries, rowAnchors } = parseGlossaryEntries(rawGlossary, minTermLength)
      if (entries.length === 0) {
        return []
      }

      const glossarySlug = slugifyFilePath(glossaryFile as FilePath) as FullSlug
      const lookup = new Map<string, GlossaryEntry>()
      for (const entry of entries) {
        lookup.set(entry.phrase.toLowerCase(), entry)
      }

      const alternation = entries.map((e) => escapeRegExp(e.phrase)).join("|")
      const pattern = new RegExp(`(?<![\\p{L}\\p{N}_-])(${alternation})(?![\\p{L}\\p{N}_-])`, "giu")

      return [
        () => {
          return (tree: Root, file: VFile) => {
            const fileSlug = file.data.slug as FullSlug | undefined
            if (!fileSlug) return

            // On the glossary page itself, inject id="<slug>" onto each table row so #anchors & popovers scroll directly to the row
            if (fileSlug.toLowerCase() === glossarySlug.toLowerCase()) {
              injectTableRowIds(tree, rowAnchors)
              return
            }

            if (skipIndexPages && (fileSlug === "index" || fileSlug.endsWith("/index"))) return

            const fm = file.data.frontmatter as Record<string, unknown> | undefined
            if (fm?.glossary === false || fm?.noGlossary === true) return

            const seenAnchors = new Set<string>()
            collectExistingGlossaryTargets(tree, glossarySlug, seenAnchors)

            const transformChildren = (parent: Root | Element) => {
              const newChildren: ElementContent[] = []
              let modified = false

              for (const child of parent.children) {
                if (child.type === "element") {
                  if (!SKIP_TAGS.has(child.tagName) && !hasSkippedClass(child)) {
                    transformChildren(child)
                  }
                  newChildren.push(child)
                  continue
                }

                if (child.type !== "text" || !child.value.trim()) {
                  newChildren.push(child as ElementContent)
                  continue
                }

                const text = child.value
                pattern.lastIndex = 0
                let lastIndex = 0
                let localChanged = false
                let match: RegExpExecArray | null

                while ((match = pattern.exec(text)) !== null) {
                  const matchedText = match[0]
                  const entry = lookup.get(matchedText.toLowerCase())
                  if (!entry || seenAnchors.has(entry.anchor)) continue

                  seenAnchors.add(entry.anchor)
                  localChanged = true
                  modified = true

                  if (match.index > lastIndex) {
                    newChildren.push({
                      type: "text",
                      value: text.slice(lastIndex, match.index),
                    } as Text)
                  }

                  const linkNode: Element = {
                    type: "element",
                    tagName: "a",
                    properties: {
                      href: `${glossarySlug}#${entry.anchor}`,
                      className: ["glossary-link"],
                      title: `Woordenlijst: ${entry.heading}`,
                    },
                    children: [{ type: "text", value: matchedText }],
                  }
                  newChildren.push(linkNode)
                  lastIndex = match.index + matchedText.length
                }

                if (localChanged) {
                  if (lastIndex < text.length) {
                    newChildren.push({
                      type: "text",
                      value: text.slice(lastIndex),
                    } as Text)
                  }
                } else {
                  newChildren.push(child as ElementContent)
                }
              }

              if (modified) {
                parent.children = newChildren
              }
            }

            transformChildren(tree)
          }
        },
      ]
    },
  }
}
