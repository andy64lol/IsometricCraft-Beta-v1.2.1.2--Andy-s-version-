module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  orderCategoryBlocks() {
    return [
      '\n<block type="control_inline_stack_output">\n    <value name="SUBSTACK">\n        <block type="procedures_return">\n            <value name="return">\n            \t<shadow type="text">\n            \t\t<field name="TEXT">1</field>\n            \t</shadow>\n            </value>\n        </block>\n    </value>\n</block>\n',
    ];
  }
  getInfo() {
    return {
      id: "pmInlineBlocks",
      name: "Inline Blocks",
      color1: "#FFAB19",
      color2: "#EC9C13",
      color3: "#CF8B17",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [],
    };
  }
};
