# AiContextRoom

A room the caller can connect to a chat as context.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The room ID. | [default to undefined]
**name** | **string** | The room title. | [default to undefined]
**path** | **string** | Where the folder sits, as the host shows it (My documents / Reports): a folder\'s pill names it in full. | [optional] [default to undefined]
**kind** | [**AiContextRoomKind**](AiContextRoomKind.md) | Whether a connected data source is a room or a folder, for a host that tells them apart: the composer draws its icon and words its remove control by it. Optional - an entry without one (saved before the field existed, or from a host that does not say) is drawn as a folder. | [optional] [default to undefined]

## Example

```typescript
import { AiContextRoom } from '@onlyoffice/docspace-api-sdk';

const instance: AiContextRoom = {
    id,
    name,
    path,
    kind,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
