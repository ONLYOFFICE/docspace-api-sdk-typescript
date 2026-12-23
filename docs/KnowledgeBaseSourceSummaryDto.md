# KnowledgeBaseSourceSummaryDto

What a knowledge base made from a room would take from it and what it would leave out.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eligibleCount** | **number** | The number of files the knowledge base would take, at any depth of the room. Zero with `complete` true means  that the knowledge base cannot be made from this room. | [default to undefined]
**eligibleSize** | **number** | The total size of the files the knowledge base would take, in bytes. | [default to undefined]
**skipped** | [**KnowledgeBaseSkippedFilesDto**](KnowledgeBaseSkippedFilesDto.md) | The files the knowledge base would leave out, counted by the reason. A file with several reasons is counted  once. | [default to undefined]
**_protected** | **boolean** | Whether the room protects its content with a watermark, a download restriction or the Virtual Data Room type.  The knowledge base keeps none of them, so `POST api/2.0/files/rooms/{id}/knowledgebase` asks for  `confirmProtected` when this is true. | [default to undefined]
**files** | [**Array&lt;KnowledgeBaseSourceFileDto&gt;**](KnowledgeBaseSourceFileDto.md) | The counted files, at any depth of the room, each with the decision for it. It holds at most 1000 of them, those  with the lowest IDs. | [default to undefined]
**complete** | **boolean** | Whether the counts cover every file of the room. False when the call stopped before the last file. | [default to undefined]

## Example

```typescript
import { KnowledgeBaseSourceSummaryDto } from '@onlyoffice/docspace-api-sdk';

const instance: KnowledgeBaseSourceSummaryDto = {
    eligibleCount,
    eligibleSize,
    skipped,
    _protected,
    files,
    complete,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
