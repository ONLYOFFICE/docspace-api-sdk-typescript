# FormGalleryDto

Where the ready-made form templates are served from, for browsing them and for submitting new ones.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**path** | **string** | Not used: the portal creates a file from a gallery template by the file address the catalog gives, not  through a listing API under `domain`. It is empty unless the configuration still sets it, and is relayed as is. | [default to undefined]
**domain** | **string** | The address of the gallery\'s catalog page, a service of the vendor rather than part of the portal. Every  field of this object is empty on an installation that configures no gallery, and a client should then not  offer the gallery at all. | [default to undefined]
**ext** | **string** | The file extension the configuration names for the gallery, relayed as is; the portal does not use it. | [default to undefined]
**uploadPath** | **string** | The path used for submitting a form of one\'s own to the gallery, the counterpart of `path` for the upload  side. The four `upload` fields are empty when the installation allows browsing but not submitting. | [default to undefined]
**uploadDomain** | **string** | The address the submission is sent to, which may differ from `domain`. | [default to undefined]
**uploadExt** | **string** | The file extension a submitted form has to carry. | [default to undefined]
**uploadDashboard** | **string** | The page a person is sent to in order to follow up on a submission, joined to `uploadDomain` the same way  as `uploadPath`. | [default to undefined]

## Example

```typescript
import { FormGalleryDto } from '@onlyoffice/docspace-api-sdk';

const instance: FormGalleryDto = {
    path,
    domain,
    ext,
    uploadPath,
    uploadDomain,
    uploadExt,
    uploadDashboard,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
