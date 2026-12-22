/** Convert ```mermaid code fences into <pre class="mermaid"> blocks before Shiki runs. */
export function remarkMermaid() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (!parent || node.type !== 'code' || node.lang !== 'mermaid') {
        return;
      }

      parent.children[index] = {
        type: 'html',
        value: `<pre class="mermaid">${escapeHtml(node.value)}</pre>`,
      };
    });
  };
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function visit(node, fn, parent = null, index = 0) {
  fn(node, index, parent);
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i += 1) {
      visit(node.children[i], fn, node, i);
    }
  }
}
