# KnowledgeBaseSkippedFilesDto

The files of a room that a knowledge base would leave out, by the reason.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**unsupportedFormat** | **number** | The number of files in a format that a knowledge base does not index. | [default to undefined]
**tooLarge** | **number** | The number of files in an indexed format that are over the size limit of a knowledge base. | [default to undefined]
**noAccess** | **number** | The number of files the calling account may read in a room whose files it may not copy or download. They are  counted here whatever their format and size. A file the account may not read is not counted anywhere. | [default to undefined]

## Example

```typescript
import { KnowledgeBaseSkippedFilesDto } from '@onlyoffice/docspace-api-sdk';

const instance: KnowledgeBaseSkippedFilesDto = {
    unsupportedFormat,
    tooLarge,
    noAccess,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
