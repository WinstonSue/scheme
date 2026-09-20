# Asynchronous Data Sources

Asynchronous data source management, the core is reflected in the dataSource property of the Field model. We can modify the dataSource of the Field in effects, or modify the dataSource property in reactions.

If the field component (such as Select) has a consumer dataSource property, when the dataSource changes, the corresponding component will automatically re-render.

<Alert>
Note: If it is a business custom component, please manually map the dataSource to the custom component, you can use  connect or observer + useField
</Alert>

Specific cases can refer to:

- `Select`
- `TreeSelect`
- `Cascader`
