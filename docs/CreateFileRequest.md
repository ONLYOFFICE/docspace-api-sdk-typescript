# CreateFileRequest

The parameters of a file that the portal creates from a template or a blank document.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | The title of the new file. The extension in it decides the format, and one of a known text, spreadsheet or  presentation format is rewritten to the DOCX, XLSX or PPTX of the portal unless `enableExternalExt` says  otherwise; a title with no extension gets DOCX added. | [default to undefined]
**templateId** | [**CreateFileRequestTemplateId**](CreateFileRequestTemplateId.md) |  | [optional] [default to undefined]
**enableExternalExt** | **boolean** | Whether the extension of the title is kept as it is: `true` stores the title verbatim, `false` rewrites a  known foreign format to the format the portal edits itself. | [optional] [default to undefined]
**formUrl** | **string** | The absolute address of a template file of the template gallery of the installation. It comes from the  gallery\'s catalog, which names it when a template is picked there. | [optional] [default to undefined]
**formId** | **number** | Not used: the id of a template of the template gallery, which older versions took. A value other than 0  returns 400; send the address of the template file in `formUrl` instead. | [optional] [default to undefined]

## Example

```typescript
import { CreateFileRequest } from '@onlyoffice/docspace-api-sdk';

const instance: CreateFileRequest = {
    title,
    templateId,
    enableExternalExt,
    formUrl,
    formId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
