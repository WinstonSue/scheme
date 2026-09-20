# 实现异步数据源

异步数据源管理，核心体现在Field模型中的 dataSource 属性，我们可以在 effects 中修改 Field 的 dataSource，也可以在 reactions 中修改 dataSource 属性。

如果字段组件内部(比如 Select)有消费 dataSource 属性，当 dataSource 发生变化时，对应组件会自动重渲染。

<Alert>
注意：如果是业务自定义组件，请手动映射dataSource到自定义组件中，可以使用 connect，也可以使用 observer + useField
</Alert>

具体案例可以参考：

- `Select`
- `TreeSelect`
- `Cascader`
