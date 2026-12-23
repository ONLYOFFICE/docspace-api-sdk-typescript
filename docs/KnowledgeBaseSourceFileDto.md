# KnowledgeBaseSourceFileDto

A file of the source room and whether a knowledge base made from the room would take it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | The ID of the file in the room. | [default to undefined]
**title** | **string** | The title of the file, with its extension. | [default to undefined]
**reason** | [**KnowledgeBaseSkipReason**](KnowledgeBaseSkipReason.md) | `None` when the knowledge base would take the file; otherwise the one reason it would leave the file out,  the first that applies in this order: `NoAccess` (the calling account may read it but may not copy or download  files of the room), `UnsupportedFormat` (a knowledge base does not index the format), `TooLarge` (over the size  limit of a knowledge base). | [default to undefined]

## Example

```typescript
import { KnowledgeBaseSourceFileDto } from '@onlyoffice/docspace-api-sdk';

const instance: KnowledgeBaseSourceFileDto = {
    id,
    title,
    reason,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
