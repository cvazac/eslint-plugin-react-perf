# Prevent new objects as JSX prop values (jsx-no-new-object-as-prop)

Creating an object during render gives the prop a different reference on each render.
This rule checks object literals, `Object()`, and instances created with `new` in the same scope.
The array and function rules handle `new Array()` and `new Function()` separately.

## Rule Details

The following patterns are considered warnings:

```jsx
<Item config={{}} />

<Item config={new Object()} />

<Item date={new Date()} />

const config = new Config();
<Item config={config} />

<Item config={Object()} />

<Item config={this.props.config || {}} />

<Item config={this.props.config ? this.props.config : {}} />

<div style={{display: 'none'}} />
```

The following patterns are not considered warnings:

```jsx
<Item config={staticConfig} />

const config = useMemo(() => new Config(), []);
<Item config={config} />
```
