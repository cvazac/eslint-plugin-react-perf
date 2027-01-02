# eslint-plugin-react-perf 3.4.1

The `jsx-no-new-object-as-prop` rule now reports instances created with `new` during render, including `new Date()` and local class instances (#108, fixes #78).

Projects using the recommended preset may see new lint errors. If a value should stay stable across renders, move it outside the component or memoize it with the appropriate dependencies. The array and function rules continue to handle `new Array()` and `new Function()` separately.
