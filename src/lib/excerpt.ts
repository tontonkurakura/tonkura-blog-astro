/**
 * Markdown 本文から meta description 用の簡潔な抜粋を生成する。
 * 見出し・画像・コードブロック・Markdown 記法を取り除き、1 行に整える。
 */
export function makeDescription(
  body: string | undefined,
  fallback: string,
  maxLen = 140,
): string {
  if (!body) return fallback;

  const cleaned = body
    // コードブロック・HTML コメント・HTML タグを除去
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    // 画像・Obsidian 埋め込みを除去
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/!\[\[[^\]]*\]\]/g, " ")
    // Markdown リンク・Wiki リンクは表示テキストだけ残す
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    // テーブル区切り行・水平線・見出し記号・引用記号・箇条書き記号を除去
    .replace(/^\s*\|?[\s:-]+\|[\s|:-]*$/gm, " ")
    .replace(/^\s*[-*_]{3,}\s*$/gm, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*([-*+]|\d+\.)\s+/gm, "")
    // 強調・インラインコード・テーブル縦棒を除去
    .replace(/[*_`~]/g, "")
    .replace(/\|/g, " ")
    // 空白を 1 つに正規化
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length < 15) return fallback;
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trimEnd()}…`;
}
