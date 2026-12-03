# ThirdPartyConfigurationDto

Everything an editor client needs in order to open one document: the document itself, the editor setup for this  caller, and the signature that lets the editors trust both.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**document** | [**DocumentConfigDto**](DocumentConfigDto.md) | The document as the editors address it: its revision key, title, type, download address and the permissions of  this caller on it. | [default to undefined]
**documentType** | **string** | The editor family the file opens in - `word`, `cell`, `slide`, `pdf` or `diagram`. It comes back empty for a  format no editor handles. | [default to undefined]
**editorConfig** | [**EditorConfigurationDto**](EditorConfigurationDto.md) | How the editor is set up for this opening: the mode, the language, the interface customization, the callback  the editors save through, and the account they attribute changes to. | [default to undefined]
**editorType** | [**EditorType**](EditorType.md) | The layout the configuration was actually built for. It echoes the requested one except where the room  overruled it, as the templates folder does by forcing the embedded viewer. | [default to undefined]
**editorUrl** | **string** | The address of the editor api script the client has to load, with the shard key of this document already  appended. Load it as it is given rather than assembling it by hand. | [default to undefined]
**token** | **string** | Signs this whole configuration so that the editors can trust it; anything a client changes in the  configuration invalidates it. It stays empty on a portal that has no signature secret configured for the  document service. | [optional] [default to undefined]
**type** | **string** | The layout spelled as a lowercase word - `desktop`, `mobile` or `embedded` - the same value the editor type  carries as a number. | [optional] [default to undefined]
**file** | [**ThirdPartyFileDto**](ThirdPartyFileDto.md) | The file the configuration was built for, in the same shape the file listings report it. | [default to undefined]
**errorMessage** | **string** | Filled in when the document could not be prepared for opening; the rest of the configuration should then not  be handed to the editors. | [optional] [default to undefined]
**startFilling** | **boolean** | Whether this caller may start a filling session on the form from inside the editor. It stays empty when the  file is not a form opened where starting is possible at all. | [optional] [default to undefined]
**fillingStatus** | **boolean** | True once the caller holds a role in the running filling session of this form. It stays empty outside a  virtual data room, where roles are the only place it is set. | [optional] [default to undefined]
**startFillingMode** | [**StartFillingMode**](StartFillingMode.md) | Which filling button the editor offers: none at all, sharing the form out for others to fill, starting a  filling session, or starting one inside the form-filling room. | [optional] [default to undefined]
**trackFormFieldChanges** | **boolean** | True when the editor should report the form fields renamed while the original form of a form-filling room is  edited, which is exactly when `PUT api/2.0/files/file/{fileId}/fieldchanges` accepts the reports. It is false  when the form is opened for viewing or filling, when the caller may not edit it, for a copy of a form, outside  a form-filling room, and with Document Server Community Edition, whose editors cannot tell the fields of the  open form. | [optional] [default to undefined]
**fillingSessionId** | **string** | Identifies the filling session this opening belongs to, and is empty when the document is not opened as part  of one. Submissions made in the editor are collected under it. | [optional] [default to undefined]
**quotaExceededScope** | [**QuotaScope**](QuotaScope.md) | Names the quota that ran out - the user, the room or the portal - and is set only when the document had to be  opened read-only because of it. | [optional] [default to undefined]
**generationToolCallState** | [**EditorToolCallStateDto**](EditorToolCallStateDto.md) | The generation the editor should run as soon as the document opens. It is set only for a document an AI agent  produced and left waiting for its content, and is empty for every other file. | [optional] [default to undefined]

## Example

```typescript
import { ThirdPartyConfigurationDto } from '@onlyoffice/docspace-api-sdk';

const instance: ThirdPartyConfigurationDto = {
    document,
    documentType,
    editorConfig,
    editorType,
    editorUrl,
    token,
    type,
    file,
    errorMessage,
    startFilling,
    fillingStatus,
    startFillingMode,
    trackFormFieldChanges,
    fillingSessionId,
    quotaExceededScope,
    generationToolCallState,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
