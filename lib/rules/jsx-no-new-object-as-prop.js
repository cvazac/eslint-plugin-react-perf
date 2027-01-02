"use strict";

const { checkConstructor, createRule } = require("../utils/common");

module.exports = createRule(
  "Prevent new objects as JSX prop values",
  "JSX attribute values should not contain objects created in the same scope",
  function(node) {
    if (node.type === "NewExpression") {
      // Array and Function constructors have their own rules.
      return !["Array", "Function"].includes(node.callee.name);
    }

    return node.type === "ObjectExpression" || checkConstructor(node, "Object");
  }
);
