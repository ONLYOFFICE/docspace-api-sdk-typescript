# FolderLinkRequest

The external link of a folder, as it is to be created or rewritten.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**linkId** | **string** | Which link the request addresses: the identifier of an existing link rewrites that link, while an identifier  that is not in use, the empty one included, creates a new link. Take an existing identifier from  `GET api/2.0/files/folder/{id}/links`. | [optional] [default to undefined]
**access** | [**FileShare**](FileShare.md) | The rights a visitor following the link is given. The value that grants nothing revokes the link instead of  setting it, and the answer is then empty. | [optional] [default to undefined]
**expirationDate** | [**ApiDateTime**](ApiDateTime.md) | The moment the link stops working, sent as an ISO-8601 stamp. A moment that lies in the past is ignored,  and leaving the field out gives the link no expiry. | [optional] [default to undefined]
**title** | **string** | The name the link is listed under for the people who manage the folder; a visitor following it never sees the  name. | [optional] [default to undefined]
**password** | **string** | The secret a visitor has to enter before the link opens. Leave it out for a link that opens without one; the  secret itself is never given back, only the fact that one is set. | [optional] [default to undefined]
**linkPublicKey** | **string** | For an item of a private room: the public X25519 key of the link, made by the creator\'s browser, as base64 of  32 bytes. | [optional] [default to undefined]
**linkPrivateKeyEnc** | **string** | For an item of a private room: the private key of the link, sealed by the creator\'s browser under the secret that  stays after `#` in the link\'s address, and with the password when the link has one. | [optional] [default to undefined]
**linkProofHash** | **string** | For an item of a private room: SHA-256 of the proof value derived from the link\'s secret, as base64 of 32 bytes. | [optional] [default to undefined]
**passwordRequired** | **boolean** | For an item of a private room: whether a visitor has to type a password, which never reaches the server. | [optional] [default to undefined]
**linkSecretWraps** | [**Array&lt;LinkSecretWrapRequest&gt;**](LinkSecretWrapRequest.md) | For an item of a private room: the link\'s secret wrapped by the browser for the room owner and room managers,  one wrap per user, so that each of them can copy the full address later. | [optional] [default to undefined]
**denyDownload** | **boolean** | Whether visitors are left with viewing alone: with true downloading and copying through the link are blocked,  with false they are allowed. | [optional] [default to undefined]
**internal** | **boolean** | Whether the link admits signed-in portal members only: with true a visitor has to sign in before the link  opens, with false anyone holding the address may follow it. | [optional] [default to undefined]
**primary** | **boolean** | Whether this link becomes the primary link of the folder, the one the Copy link action of a client hands  out; a folder has one primary link at a time. | [optional] [default to undefined]

## Example

```typescript
import { FolderLinkRequest } from '@onlyoffice/docspace-api-sdk';

const instance: FolderLinkRequest = {
    linkId,
    access,
    expirationDate,
    title,
    password,
    linkPublicKey,
    linkPrivateKeyEnc,
    linkProofHash,
    passwordRequired,
    linkSecretWraps,
    denyDownload,
    internal,
    primary,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
