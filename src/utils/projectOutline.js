export function buildSectionOutline(section) {
  const items = []
  const parents = []

  section.blocks.forEach((block, index) => {
    if (block.type !== 'heading') {
      const parent = parents.at(-1)?.item
      ;(parent ? parent.children : items).push({
        kind: 'block',
        key: `${section.id}--block-${index}`,
        block,
      })
      return
    }

    const level = Number.isFinite(block.level) ? block.level : 3
    while (parents.length && parents.at(-1).level >= level) parents.pop()

    const item = {
      kind: 'heading',
      id: `${section.id}--heading-${index}`,
      title: block.text,
      level,
      children: [],
    }
    const parent = parents.at(-1)?.item
    ;(parent ? parent.children : items).push(item)
    parents.push({ item, level })
  })

  return { ...section, outline: items }
}
