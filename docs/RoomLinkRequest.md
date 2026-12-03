# RoomLinkRequest

The link of a room to create, change or revoke.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**linkId** | **string** | Which link to change, taken from `GET api/2.0/files/rooms/{id}/links`. Leaving it out creates a link, and an  identifier the room does not know creates a link carrying that identifier. | [optional] [default to undefined]
**access** | [**FileShare**](FileShare.md) | What whoever opens the link may do in the room. The value 0 revokes the link instead of changing it, and the  levels a room accepts depend on its kind. | [optional] [default to undefined]
**expirationDate** | [**ApiDateTime**](ApiDateTime.md) | When the link stops working, written with the offset of the portal time zone. A date already past is ignored  for an external link and refused for an invitation link, and a date further ahead than the portal  allows is refused as well; leaving it out means the link does not expire. | [optional] [default to undefined]
**internal** | **boolean** | Whether the external link works only for people already signed in to the portal. With it off the link opens  the room for anyone who has the address, subject to the password. | [optional] [default to undefined]
**title** | **string** | The name the link is shown under in the room. An empty value is accepted and the portal names the link itself,  so the answer is what tells the caller the name in use. | [optional] [default to undefined]
**linkType** | [**LinkType**](LinkType.md) | Which kind of link to create: an invitation link makes whoever opens it a member of the room, while an  external link opens the room without an account. It is fixed when the link is created and is ignored on later  changes. | [optional] [default to undefined]
**password** | **string** | The password an external link asks for before it opens the room. An empty value leaves the link open to anyone  who has the address, and the password is never returned when links are listed. | [optional] [default to undefined]
**linkPublicKey** | **string** | For an item of a private room: the public X25519 key of the link, made by the creator\'s browser, as base64 of  32 bytes. | [optional] [default to undefined]
**linkPrivateKeyEnc** | **string** | For an item of a private room: the private key of the link, sealed by the creator\'s browser under the secret that  stays after `#` in the link\'s address, and with the password when the link has one. | [optional] [default to undefined]
**linkProofHash** | **string** | For an item of a private room: SHA-256 of the proof value derived from the link\'s secret, as base64 of 32 bytes. | [optional] [default to undefined]
**passwordRequired** | **boolean** | For an item of a private room: whether a visitor has to type a password, which never reaches the server. | [optional] [default to undefined]
**linkSecretWraps** | [**Array&lt;LinkSecretWrapRequest&gt;**](LinkSecretWrapRequest.md) | For an item of a private room: the link\'s secret wrapped by the browser for the room owner and room managers,  one wrap per user, so that each of them can copy the full address later. | [optional] [default to undefined]
**denyDownload** | **boolean** | Whether people arriving through the link are stopped from downloading and printing what they open. They can  still read the documents in the editor. | [optional] [default to undefined]
**maxUseCount** | **number** | How many people an invitation link may still let in before it stops working. A value below the number of  people who already used it is refused, and leaving it out puts no ceiling on the link. | [optional] [default to undefined]
**currentUseCount** | **number** | How many people have already joined through this invitation link. The value is kept by the portal: it is  reported back when links are listed and anything sent here is ignored. | [optional] [default to undefined]

## Example

```typescript
import { RoomLinkRequest } from '@onlyoffice/docspace-api-sdk';

const instance: RoomLinkRequest = {
    linkId,
    access,
    expirationDate,
    internal,
    title,
    linkType,
    password,
    linkPublicKey,
    linkPrivateKeyEnc,
    linkProofHash,
    passwordRequired,
    linkSecretWraps,
    denyDownload,
    maxUseCount,
    currentUseCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
