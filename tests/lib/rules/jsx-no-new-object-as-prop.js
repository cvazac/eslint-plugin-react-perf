"use strict";
const { testRule}  = require("../utils/common");

var invalidObjectExpressions = [
  { code: "<Item prop={{foo: 123}} />", line: 1, column: 13 }
].map(function({ code, line, column }) {
  return {
    code,
    errors: [
      {
        line,
        column,
      }
    ]
  };
});

var invalidNewExpressions = [
  { code: "<Item prop={new Object} />", line: 1, column: 13 },
  { code: "<Item prop={new Object()} />", line: 1, column: 13 },
  { code: "<Item prop={new Date()} />", line: 1, column: 13 },
  { code: "<Item prop={new Promise(resolve => resolve())} />", line: 1, column: 13 },
  { code: "<Item prop={new models.Config()} />", line: 1, column: 13 },
  {
    code: `class Config {}
function Component() {
  const config = new Config();
  return <Item config={config} />;
}`,
    line: 3,
    column: 18,
  }
].map(function({ code, line, column }) {
  return {
    code,
    errors: [
      {
        line,
        column,
      }
    ]
  };
});

var invalidCallExpressions = [
  { code: "<Item prop={Object()} />", line: 1, column: 13 }
].map(function({ code, line, column }) {
  return {
    code,
    errors: [
      {
        line,
        column,
      }
    ]
  };
});

module.exports = testRule(
  "../../../lib/rules/jsx-no-new-object-as-prop",
  "jsx-no-new-object-as-prop",
  "JSX attribute values should not contain objects created in the same scope",
  "{}",
  [].concat(
    invalidObjectExpressions,
    invalidNewExpressions,
    invalidCallExpressions
  ),
  [
    { code: "<Item prop={new Array()} />" },
    { code: "<Item prop={new Function()} />" },
    { code: "<Item prop={Date()} />" },
    {
      code: `function Component() {
  const config = useMemo(() => new Config(), []);
  return <Item config={config} />;
}`,
    },
    {
      code: `const config = new Config();
function Component() {
  return <Item config={config} />;
}`,
    },
  ]
);
