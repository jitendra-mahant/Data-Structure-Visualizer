export class TreeNode {
  constructor(id, tag, classes = "") {
    this.id = id;
    this.tag = tag;
    this.classes = classes;
    this.children = [];
  }
  addChild(node) {
    this.children.push(node);
  }
}

export function createInitialDOMTree() {
  const html = new TreeNode("node-html", "html");
  const head = new TreeNode("node-head", "head");
  const body = new TreeNode("node-body", "body");
  
  html.addChild(head);
  html.addChild(body);
  
  const title = new TreeNode("node-title", "title");
  head.addChild(title);
  
  const div = new TreeNode("node-div1", "div", "container");
  const p = new TreeNode("node-p1", "p", "text");
  body.addChild(div);
  div.addChild(p);
  
  return html;
}
