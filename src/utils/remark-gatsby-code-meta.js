/** Convert Gatsby Prism fences like ```javascript{numberLines: true} into standard lang + meta. */
export function remarkGatsbyCodeMeta() {
  return (tree) => {
    visit(tree, (node) => {
      if (node.type !== 'code' || typeof node.lang !== 'string' || !node.lang.includes('{')) {
        return;
      }

      const [lang, ...rest] = node.lang.split('{');
      node.lang = lang.trim();
      const leftover = rest.join('{').replace(/\}/g, '').trim();
      node.meta = [leftover, node.meta].filter(Boolean).join(' ');
    });
  };
}

function visit(node, fn) {
  fn(node);
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      visit(child, fn);
    }
  }
}
