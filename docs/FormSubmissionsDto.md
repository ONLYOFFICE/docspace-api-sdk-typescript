# FormSubmissionsDto

All completed copies of a form, together with the description of the fields they were filled into.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**metadata** | [**Array&lt;FormMetadataDto&gt;**](FormMetadataDto.md) | Describes the fields of the form version that is being filled - the key each value is stored under, the type  and format of the field and, where the field offers a fixed set of answers, those answers - in the order the  fields are laid out, which is the order to build a results table in. It comes back empty when the portal holds  no indexed description of that version. | [optional] [default to undefined]
**submissions** | [**Array&lt;FormResultsDto&gt;**](FormResultsDto.md) | One entry per completed copy, ordered by the copy number that `formsData` carries. An empty list means nothing  has been completed for the version that is currently being filled; the copies of earlier versions of the form  are not reported here, only in the spreadsheet report. | [optional] [default to undefined]

## Example

```typescript
import { FormSubmissionsDto } from '@onlyoffice/docspace-api-sdk';

const instance: FormSubmissionsDto = {
    metadata,
    submissions,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
