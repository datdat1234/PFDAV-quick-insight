/**
 * Tiny, dependency-free Markdown renderer for notebook text.
 * Supports paragraphs, nested bullet/numbered lists, **bold**, *italic*, `code`,
 * [links](https://…), bare URLs and simple inline LaTeX ($…$).
 * All input is HTML-escaped before any markup is produced.
 */

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const MATH_SYMBOLS = {
  '\\le': '≤',
  '\\leq': '≤',
  '\\ge': '≥',
  '\\geq': '≥',
  '\\ne': '≠',
  '\\neq': '≠',
  '\\approx': '≈',
  '\\times': '×',
  '\\cdot': '·',
  '\\pm': '±',
  '\\sim': '~',
  '\\%': '%',
}

/** Converts a small subset of LaTeX (text, super/subscripts, common symbols) to HTML. */
function mathToHtml(tex) {
  let out = escapeHtml(tex)
  out = out.replace(/\\text\{([^}]*)\}/g, '$1')
  out = out.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9])/g, '<sup>$1</sup>')
  out = out.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>')
  out = out.replace(/\\[A-Za-z%]+/g, (cmd) => MATH_SYMBOLS[cmd] ?? cmd)
  return `<span class="math">${out}</span>`
}

function renderInline(text) {
  const stash = []
  const keep = (html) => `\u0000${stash.push(html) - 1}\u0000`

  let s = text
  s = s.replace(/`([^`]+)`/g, (_, code) => keep(`<code>${escapeHtml(code)}</code>`))
  s = s.replace(/\$([^$\n]+)\$/g, (_, tex) => keep(mathToHtml(tex)))
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) =>
    keep(`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`),
  )
  s = s.replace(/https?:\/\/[^\s<]+[^\s<.,;:)]/g, (url) =>
    keep(`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`),
  )

  s = escapeHtml(s)
  s = s.replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/\*(?=\S)(.+?)(?<=\S)\*/g, '<em>$1</em>')
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)])
}

const ITEM_RE = /^(\s*)([*\-•]|\d+\.)\s+(.*)$/

/** Renders Markdown text to an HTML string (safe: input is escaped). */
export function renderMarkdown(source) {
  const lines = source.replace(/\t/g, '    ').split('\n')
  const html = []
  let para = []
  // Stack of open lists: { indent, tag, items: [{ text, children }] }
  let listRoot = null
  let stack = []

  const flushPara = () => {
    if (!para.length) return
    const body = para.map((l, i) => {
      const hardBreak = / {2,}$/.test(l) && i < para.length - 1
      return renderInline(l.trim()) + (hardBreak ? '<br>' : '')
    })
    html.push(`<p>${body.join(' ').replace(/<br> /g, '<br>')}</p>`)
    para = []
  }

  const renderList = (list) =>
    `<${list.tag}>${list.items
      .map((it) => `<li>${renderInline(it.text)}${it.children.map(renderList).join('')}</li>`)
      .join('')}</${list.tag}>`

  const flushList = () => {
    if (listRoot) html.push(renderList(listRoot))
    listRoot = null
    stack = []
  }

  const nextNonBlank = (from) => {
    for (let j = from; j < lines.length; j++) if (lines[j].trim()) return lines[j]
    return ''
  }

  lines.forEach((line, idx) => {
    if (!line.trim()) {
      flushPara()
      // A blank line only ends a list when the next content is not another list item.
      if (listRoot && !ITEM_RE.test(nextNonBlank(idx + 1))) flushList()
      return
    }
    const m = line.match(ITEM_RE)
    if (m) {
      flushPara()
      const indent = m[1].length
      const tag = /\d/.test(m[2]) ? 'ol' : 'ul'
      const item = { text: m[3].trim(), children: [] }
      while (stack.length && indent < stack[stack.length - 1].indent) stack.pop()
      const top = stack[stack.length - 1]
      if (!top) {
        if (!listRoot) listRoot = { indent, tag, items: [item] }
        else listRoot.items.push(item)
        stack = [listRoot]
      } else if (indent > top.indent) {
        const parent = top.items[top.items.length - 1]
        const list = { indent, tag, items: [item] }
        parent.children.push(list)
        stack.push(list)
      } else {
        top.items.push(item)
      }
      return
    }
    if (listRoot) {
      // Lazy continuation of the previous list item.
      const list = stack[stack.length - 1]
      const last = list.items[list.items.length - 1]
      last.text += ` ${line.trim()}`
      return
    }
    para.push(line)
  })
  flushPara()
  flushList()
  return html.join('')
}
