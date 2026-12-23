# ThirdPartyFolderDto

The folder, with the fields that only a room carries filled in when the folder is a room.

Inherits from [ThirdPartyFileEntryDto](ThirdPartyFileEntryDto.md).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | The name shown for the entry. For a file it carries the extension, which is how the format is recognised, and  for a room it is the room name. | [optional] [default to undefined]
**access** | [**FileShare**](FileShare.md) | The level the calling account holds on this entry, resolved from its own rights, the groups it belongs to and  any link it came in through. It is the level itself, not what the account may do with it - the action flags  below answer that. | [optional] [default to undefined]
**sharedBy** | [**EmployeeDto**](EmployeeDto.md) | Who gave the calling account the access it is using. It is filled in only while the entry is being read  through a share, and never for a caller without an account. | [optional] [default to undefined]
**ownedBy** | [**EmployeeDto**](EmployeeDto.md) | Who owns the place the entry is shared from - the creator of the room it lies in, or of the personal section  that holds it. It is filled in only while the entry is being read through a share, and never for a caller  without an account. | [optional] [default to undefined]
**shared** | **boolean** | Whether at least one external link exists for the entry, whichever kind. It says nothing about accounts and  groups - those are counted by the flag for members below. | [optional] [default to undefined]
**sharedForUser** | **boolean** | Whether at least one account or group has been given rights on the entry directly, as opposed to reaching it  through a link or through the room around it. | [optional] [default to undefined]
**sharedExternal** | **boolean** | Whether one of the entry\'s links is open to people outside the portal, as opposed to a link that only its own  members can follow. This is the flag to watch when the concern is who can reach the content from outside. | [optional] [default to undefined]
**externalLinksCount** | **number** | For a private room or an item in one, read by the room owner or a room manager: how many external links are set  on this entry itself, not counting revoked or expired ones and links of the folders around it. A link that a gate  keeps closed (an archived room, the portal setting) still counts. The field is absent for every other reader and  entry. | [optional] [default to undefined]
**parentShared** | **boolean** | Whether the entry is reachable because the room or folder around it is shared, rather than through rights of  its own. A copy or a move takes the entry out of that scope. | [optional] [default to undefined]
**shortWebUrl** | **string** | A shortened address that opens the entry through the link it is being read with. It is an empty string  whenever no link applies, which is the usual case for a member browsing their own rooms. | [optional] [default to undefined]
**created** | [**ApiDateTime**](ApiDateTime.md) | When the entry was created, written with the offset of the portal\'s time zone. For a file restored from an  older version this is still the moment the file first appeared. | [optional] [default to undefined]
**createdBy** | [**EmployeeDto**](EmployeeDto.md) | Who created the entry. It is null for a caller without an account, who is told nothing about the portal\'s  members. | [optional] [default to undefined]
**updated** | [**ApiDateTime**](ApiDateTime.md) | When the entry last changed, written with the offset of the portal\'s time zone. It is never reported as  earlier than the creation moment, so the two can be compared safely. | [optional] [default to undefined]
**autoDelete** | [**ApiDateTime**](ApiDateTime.md) | When the entry will disappear on its own, written with the offset of the portal\'s time zone. It is filled in  only where a removal is actually scheduled - something in the trash while the portal cleans it up  automatically, or a guest\'s own documents - so a null means nothing is scheduled rather than that the entry is  permanent. | [optional] [default to undefined]
**rootFolderType** | [**FolderType**](FolderType.md) | The section the entry ultimately belongs to, which is what tells a personal document from one inside a room,  from a template and from something in the trash or the archive. | [optional] [default to undefined]
**parentRoomType** | [**FolderType**](FolderType.md) | The kind of room the entry lies in, which decides what the room allows - filling forms, public links,  indexing. It is null for an entry that is not inside a room at all. | [optional] [default to undefined]
**updatedBy** | [**EmployeeDto**](EmployeeDto.md) | Who changed the entry last. It is null for a caller without an account. | [optional] [default to undefined]
**providerItem** | **boolean** | Set when the entry is stored on a connected third-party account rather than on the portal, and null when it is  stored on the portal. Such an entry is identified by a string rather than a number, and some operations skip  it. | [optional] [default to undefined]
**providerKey** | **string** | Which third-party service holds the entry, matching the keys accepted by the third-party operations. It is  null for an entry stored on the portal. | [optional] [default to undefined]
**providerId** | **number** | The connected account the entry comes from, for telling apart two connections to the same service. It is null  for an entry stored on the portal. | [optional] [default to undefined]
**order** | **string** | The place of the entry in a room where the members arrange the content themselves, given as the position of  the entry preceded by the positions of the folders leading to it, separated by dots. It is empty when nothing  has been arranged. | [optional] [default to undefined]
**isFavorite** | **boolean** | Set when the calling account has marked the entry as a favorite, which is what puts it into the favorites  listing. For a file that is not marked it is null rather than false. | [optional] [default to undefined]
**fileEntryType** | [**FileEntryType**](FileEntryType.md) | Tells a folder from a file, and so which of the two shapes the rest of the object has. A room is reported as a  folder here. | [optional] [default to undefined]
**entryKind** | **string** | Which concrete type the object is: `file`, `thirdPartyFile`, `folder`, `thirdPartyFolder`. It is what tells the types apart in a list that mixes several of them; a response limited by `fields` may leave it out. | [optional] [default to undefined]
**id** | **string** | The identifier to pass back to the other operations of this entry. It is a number for storage on the portal  and a string for a connected third-party account, and it is unique only within its own kind, so files and  folders may carry the same value. | [optional] [default to undefined]
**rootFolderId** | **string** | The section the entry ultimately lies in, as an identifier that can be listed like any other folder. For an  entry inside a room this is the rooms section, not the room. | [optional] [default to undefined]
**originId** | **string** | The folder the entry was deleted from, which is where restoring it puts it back. It is left out of the answer  unless the entry is in the trash. | [optional] [default to undefined]
**originRoomId** | **string** | The room the entry was deleted from, left out of the answer for anything that was not deleted out of a room. | [optional] [default to undefined]
**originTitle** | **string** | The name of the folder the entry was deleted from, for showing where it would be restored to. It is null for  an entry that is not in the trash. | [optional] [default to undefined]
**originRoomTitle** | **string** | The name of the room the entry was deleted from, null for anything that was not deleted out of a room. | [optional] [default to undefined]
**canShare** | **boolean** | Whether the calling account may change who has access to the entry, and so whether offering a sharing dialog  for it makes sense. It is false in rooms whose access is fixed by the room itself, such as a private one, even  for its manager. | [optional] [default to undefined]
**shareSettings** | [**FileEntryDtoAllOfShareSettings**](FileEntryDtoAllOfShareSettings.md) |  | [optional] [default to undefined]
**security** | [**FileEntryDtoAllOfSecurity**](FileEntryDtoAllOfSecurity.md) |  | [optional] [default to undefined]
**availableShareRights** | [**FileEntryDtoAllOfAvailableShareRights**](FileEntryDtoAllOfAvailableShareRights.md) |  | [optional] [default to undefined]
**requestToken** | **string** | The token of the link the entry is being read through, which is the value the external-share operations expect  and which also has to be carried by the download and preview addresses. It is null whenever the entry is not  being read through a link. | [optional] [default to undefined]
**external** | **boolean** | Set when the link being used was made for this very entry, and false when the entry is reached through a link  to the room around it. It is null when no link is involved. | [optional] [default to undefined]
**expirationDate** | [**ApiDateTime**](ApiDateTime.md) | When the link being used stops working, written with the offset of the portal\'s time zone. It is null for a  link that never expires and whenever no link is involved. | [optional] [default to undefined]
**isLinkExpired** | **boolean** | Set when the link being used has already passed its expiration date, which is why the entry cannot be opened  even though it is described here. It is null when no link is involved. | [optional] [default to undefined]
**assignedMetadataTemplates** | **Array&lt;number&gt;** | The IDs of the metadata templates assigned to the file entry. | [optional] [default to undefined]
**hasMetadataFields** | **boolean** | Whether the entry has a metadata field a user can see and fill, by hand or with the AI filling: a field of a  visible assigned template, or a custom field. False when the entry has no metadata, when its assigned templates  are all hidden, or when they have no fields. It says nothing about the values: it stays true once every field is  filled, and nothing about the caller\'s rights: writing the values still needs the right to edit the entry  (`security.Edit`). It cannot be derived from `assignedMetadataTemplates`, which lists hidden templates too and  never lists the custom fields. Present, with a value, in the folder listing and in the file and folder info  responses; absent in the other responses that carry an entry (the answer to a creation, an upload or a rename),  which do not compute it, and for an entry of a third-party storage, which has no metadata. The same flag is  answered by `GET api/2.0/files/metadata/file/{fileId}` and `GET api/2.0/files/metadata/folder/{folderId}`. | [optional] [default to undefined]
**metadataMatches** | [**Array&lt;MetadataMatchDto&gt;**](MetadataMatchDto.md) | Where the search text of the listing was met in the metadata of the entry: one item per string value holding  the text, in the order of the fields. Present only in a listing filtered by text, and only for the entries whose  metadata contain it; an entry found by its title alone carries nothing here. | [optional] [default to undefined]
**parentId** | **string** | The folder this one is listed in. For a room it is the root of the section the room lives in, and for an entry  opened through a sharing link whose real parent the caller may not read it is the root of the section with the  entries shared with them. | [optional] [default to undefined]
**filesCount** | **number** | How many files lie directly in the folder, without counting the subfolders. Always 0 for an AI project, whose  files no listing shows, and for the roots of the `Rooms`, room templates, default templates, AI agents and AI  rooms sections, for which the number is not collected. | [optional] [default to undefined]
**foldersCount** | **number** | How many subfolders lie directly in the folder. For an AI room the two service subfolders it always holds are  subtracted, so the number matches what a listing of it shows. Always 0 for an AI project, whose thread folders  no listing shows, and for the roots of the `Rooms`, room templates, default templates, AI agents and AI rooms  sections. | [optional] [default to undefined]
**isShareable** | **boolean** | Whether the caller may hand out access to the folder. It is filled in only for the folder a folder-contents  answer is about, and is null in every other answer, so null says nothing about the sharing rights. | [optional] [default to undefined]
**_new** | **number** | How many entries inside the folder the caller has not opened yet, the number drawn as the badge on it. An  account that turned the badges off in its own settings always reads 0 here, so 0 alone does not prove that  everything has been seen. | [optional] [default to undefined]
**mute** | **boolean** | Whether the caller silenced the notifications of this room: true means no message about its activity reaches  them. The choice belongs to the reading account rather than to the room, so two members of one room read  different values. | [optional] [default to undefined]
**tags** | **Array&lt;string&gt;** | The names of the tags attached to the room. Empty for a folder that is not a room, since only rooms carry  tags, and the names are the ones from the portal tag catalogue. | [optional] [default to undefined]
**logo** | [**LogoDto**](LogoDto.md) | The addresses of the room logo in four sizes, together with the colour and the built-in cover that are drawn  when no logo was uploaded. A room without a logo answers with four empty addresses rather than with null, and  the field is null for a folder that is not a room. | [optional] [default to undefined]
**pinned** | **boolean** | Whether the caller pinned the room to the top of their own room list. Pinning is personal and is lost when the  room is archived. | [optional] [default to undefined]
**roomType** | [**RoomType**](RoomType.md) | The kind of the room, which decides the default access rules of its members. Null for a folder that is not a  room. | [optional] [default to undefined]
**_private** | **boolean** | Whether the room is a private one, which limits it to the accounts invited into it and needs encryption keys  set up for each of them. | [optional] [default to undefined]
**indexing** | **boolean** | Whether the contents of the room are kept in an explicit numbered order, the one reported as `order` on each  entry, instead of being left to the sorting the reader asks for. | [optional] [default to undefined]
**denyDownload** | **boolean** | Whether downloading and printing the contents of the room is forbidden, which leaves its members with viewing  and editing in the editor. | [optional] [default to undefined]
**lifetime** | [**RoomDataLifetimeDto**](RoomDataLifetimeDto.md) | The rule by which the files of the room are removed once they grow old. Null when the room has no such rule,  which is also what is reported after the rule is switched off, because switching it off erases it. | [optional] [default to undefined]
**watermark** | [**WatermarkDto**](WatermarkDto.md) | The watermark stamped over the documents of the room while they are viewed and printed. Null when the room has  no watermark, and for every folder that is not a room. | [optional] [default to undefined]
**type** | [**FolderType**](FolderType.md) | The part the folder plays inside its room: one of the service folders of the form-filling flow, or the  knowledge and result storages of an AI room. It stays null for an ordinary folder and for the room itself, so  it does not describe folders in general. | [optional] [default to undefined]
**inRoom** | **boolean** | Whether the caller holds the room through an invitation of their own: true for the account that created it and  for a member invited personally, false when the access comes from a group they belong to, and null for a  folder that is not a room. | [optional] [default to undefined]
**quotaLimit** | **number** | How much space the files of the room may take, in bytes. It is the limit set on this room, or the portal  default for rooms when none was set. Null when the tariff of the portal does not count room statistics, when  room quotas are switched off, when the room lies in the archive or the trash, or when the role of the caller  in the room carries no editing rights - a viewer, a commenter, a reviewer and a form filler do not see the  figure, a room manager, a content creator and an editor do. | [optional] [default to undefined]
**isCustomQuota** | **boolean** | Whether `quotaLimit` is a limit set on this room (true) or the portal default for rooms (false). Null exactly  when `quotaLimit` is null. | [optional] [default to undefined]
**usedSpace** | **number** | How much the files of the room take, in bytes, as of the last time the counter was recomputed. The counter is  refreshed when a file operation finishes, so a read right after an upload or a deletion can still report the  previous figure. Null for a folder that is not a room, and for an AI project the caller may not edit: the files  of a project belong to the members who added them, so only who manages the project sees their total. | [optional] [default to undefined]
**passwordProtected** | **boolean** | Whether the sharing link the folder was opened through asks for a password that has not been entered yet.  While it is true the contents stay unreadable; send the password to `POST api/2.0/files/share/{key}/password`  first. Null when the folder was not reached through a link. | [optional] [default to undefined]
**expired** | **boolean** | Deprecated, read `isLinkExpired` instead: whether the sharing link the folder was opened through has run out  of its lifetime. | [optional] [default to undefined]
**chatSettings** | [**ChatSettingsDto**](ChatSettingsDto.md) | The chat configuration of an AI room. Only the system prompt is reported here, whatever else the room stores,  and the field is null for every folder that is not an AI room. | [optional] [default to undefined]
**rootRoomType** | [**RoomType**](RoomType.md) | The kind of the room the folder lies in. It is filled in only for the folder a folder-contents answer is  about, and only when that room is an AI room, so it is null in every other answer and for every other room  kind. | [optional] [default to undefined]
**saveFormAsXLSX** | **boolean** | Whether the answers collected in this form-filling room are also gathered into a spreadsheet next to the  completed copies. Filled in for form-filling rooms only. | [optional] [default to undefined]
**sendFormToExternalDB** | **boolean** | Whether the answers collected in this form-filling room are also pushed into the external database configured  for the portal. Filled in for form-filling rooms only. | [optional] [default to undefined]
**originalFormId** | **number** | The form the completed copies in this folder were filled from, taken from the copy submitted last. Null while  the folder holds no completed copy, and for every folder that does not collect them. | [optional] [default to undefined]
**linkedProjectsCount** | **number** | How many AI projects use the room as a source. Every project the room is linked to is counted, the ones the  caller may not read included, so the number can be higher than the list of `GET  api/2.0/files/rooms/{id}/projects` is long. 0 means that no project uses the room. Filled in for a Knowledge  and an Instructions room only: null for every other room type, an AI project included, and for a folder that  is not a room. | [optional] [default to undefined]
**vectorizationStatus** | [**VectorizationStatus**](VectorizationStatus.md) | How far the indexing of a Knowledge room\'s files for AI search has got, taken over all of them: `Failed` when  the indexing of any file failed, otherwise `InProgress` while any file is still being indexed, otherwise  `Completed`. It is the `vectorizationStatus` of the files in the room as `GET api/2.0/files/{folderId}`  returns them, so a file whose indexing stopped without an answer counts as `InProgress`. Null for a Knowledge  room that holds no file queued for indexing, for every other room type and for a folder that is not a room. | [optional] [default to undefined]
**aiSummary** | [**AiSummaryDto**](AiSummaryDto.md) | The chat model and the linked Instructions and Knowledge rooms of an AI project. Filled in for an AI project  only: null for every other room type and for a folder that is not a room. | [optional] [default to undefined]

## Example

```typescript
import { ThirdPartyFolderDto } from '@onlyoffice/docspace-api-sdk';

const instance: ThirdPartyFolderDto = {
    title,
    access,
    sharedBy,
    ownedBy,
    shared,
    sharedForUser,
    sharedExternal,
    externalLinksCount,
    parentShared,
    shortWebUrl,
    created,
    createdBy,
    updated,
    autoDelete,
    rootFolderType,
    parentRoomType,
    updatedBy,
    providerItem,
    providerKey,
    providerId,
    order,
    isFavorite,
    fileEntryType,
    entryKind,
    id,
    rootFolderId,
    originId,
    originRoomId,
    originTitle,
    originRoomTitle,
    canShare,
    shareSettings,
    security,
    availableShareRights,
    requestToken,
    external,
    expirationDate,
    isLinkExpired,
    assignedMetadataTemplates,
    hasMetadataFields,
    metadataMatches,
    parentId,
    filesCount,
    foldersCount,
    isShareable,
    _new,
    mute,
    tags,
    logo,
    pinned,
    roomType,
    _private,
    indexing,
    denyDownload,
    lifetime,
    watermark,
    type,
    inRoom,
    quotaLimit,
    isCustomQuota,
    usedSpace,
    passwordProtected,
    expired,
    chatSettings,
    rootRoomType,
    saveFormAsXLSX,
    sendFormToExternalDB,
    originalFormId,
    linkedProjectsCount,
    vectorizationStatus,
    aiSummary,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
