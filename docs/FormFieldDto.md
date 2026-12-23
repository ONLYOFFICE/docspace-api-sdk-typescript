# FormFieldDto

One field of a PDF form, described the way `POST api/2.0/docs/fillForm` takes its value.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**key** | **string** | The key the form author gave the field: the key of its value in the `fields` of a fill. | [default to undefined]
**type** | [**FormFieldType**](FormFieldType.md) | What kind of field it is, which decides what value it takes. | [default to undefined]
**fillable** | **boolean** | True when a fill can set the field; false for a picture, a signature, a button, a kind the portal does not know,  a field that a PDF from another editor marks read-only, and a field with a blank key. | [optional] [default to undefined]
**role** | **string** | The role the field belongs to; null for a field of no role and for every field of a PDF without the ONLYOFFICE  form layer. | [optional] [default to undefined]
**mine** | **boolean** | True when the field is the caller\'s to fill: the form is filled without assigned roles, or the field belongs to  the caller\'s role whose turn it is. With no turn of the caller\'s roles, a field of any of them. | [optional] [default to undefined]
**required** | **boolean** | True when a submission needs a value in the field. | [default to undefined]
**tip** | **string** | The hint the form author wrote for the field, which tells what to enter; null when there is none. | [optional] [default to undefined]
**placeholder** | **string** | The text an empty field shows; null when there is none. | [optional] [default to undefined]
**_options** | **Array&lt;string&gt;** | The names a list or a group of radio buttons offers, one of which is the value; null for other kinds. A PDF  without the ONLYOFFICE form layer lists every item it stores, which may include the hint an empty list shows. | [optional] [default to undefined]
**format** | **string** | The display format of a date field, such as `dd.MM.yyyy`; null for other kinds. | [optional] [default to undefined]
**maxLength** | **number** | The most characters a text field takes; null when it has no limit. | [optional] [default to undefined]
**parts** | **number** | The number of parts of a field made of several parts, whose value is the parts joined by dots; null for other  kinds. | [optional] [default to undefined]
**value** | **string** | The value the field holds now: text as shown, a date in its display format, `true` or `false` for a check box,  the chosen name for a list or radio buttons. Null when the field is empty, for a picture or a signature, and for  every field when the caller may not copy the file or its room puts a watermark on it. | [optional] [default to undefined]

## Example

```typescript
import { FormFieldDto } from '@onlyoffice/docspace-api-sdk';

const instance: FormFieldDto = {
    key,
    type,
    fillable,
    role,
    mine,
    required,
    tip,
    placeholder,
    _options,
    format,
    maxLength,
    parts,
    value,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
