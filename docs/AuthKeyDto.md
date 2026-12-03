# AuthKeyDto

One key of an authorization provider or a storage, with how the settings form shows it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | The authorization key name. | [default to undefined]
**value** | **string** | The authorization key value. | [default to undefined]
**title** | **string** | The authorization key title. | [optional] [default to undefined]
**type** | **string** | The field type: text, password, select, toggle. | [optional] [default to undefined]
**_options** | **Array&lt;string&gt;** | The list of options for select type fields. | [optional] [default to undefined]
**dependsOn** | **string** | The name of another key of the same form this field depends on for visibility; null when the field is always shown. | [optional] [default to undefined]
**dependsOnValue** | **string** | The first of `dependsOnValues`, kept for clients that read a single value; null when the field is always shown. | [optional] [default to undefined]
**dependsOnValues** | **Array&lt;string&gt;** | Every value of the `dependsOn` key that makes this field visible; null when the field is always shown. Read this  list rather than `dependsOnValue`, which holds only its first value. | [optional] [default to undefined]

## Example

```typescript
import { AuthKeyDto } from '@onlyoffice/docspace-api-sdk';

const instance: AuthKeyDto = {
    name,
    value,
    title,
    type,
    _options,
    dependsOn,
    dependsOnValue,
    dependsOnValues,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
