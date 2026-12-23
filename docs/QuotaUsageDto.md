# QuotaUsageDto

The quota of a portal and how much of it is used.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenantId** | **number** | The ID of the portal. | [optional] [default to undefined]
**tenantAlias** | **string** | The short name of the portal. | [optional] [default to undefined]
**tenantDomain** | **string** | The domain name of the portal: the custom domain if one is mapped to the portal. | [optional] [default to undefined]
**storageSize** | **number** | The storage limit of the portal, in bytes. 9223372036854775807 if the plan sets no limit. | [optional] [default to undefined]
**usedSize** | **number** | The storage the portal uses, in bytes. | [optional] [default to undefined]
**maxRoomAdminsCount** | **number** | The largest allowed number of paid users: the owner, DocSpace admins and room admins.  2147483647 if the plan sets no limit. | [optional] [default to undefined]
**roomAdminCount** | **number** | The number of paid users: the owner, DocSpace admins and room admins. Disabled accounts are not counted. | [optional] [default to undefined]
**maxUsers** | **number** | The largest allowed number of guests. -1 means no limit. | [optional] [default to undefined]
**usersCount** | **number** | The number of guests. Disabled accounts are not counted, and neither are accounts of the user type. | [optional] [default to undefined]
**maxRoomsCount** | **number** | The largest allowed number of rooms. -1 means no limit. | [optional] [default to undefined]
**roomsCount** | **number** | The number of rooms, form rooms and private rooms included.  Archived rooms, room templates and the rooms counted in `aiAgentsCount` are left out. | [optional] [default to undefined]
**maxAIAgentsCount** | **number** | The largest allowed value of `aiAgentsCount`. -1 means no limit. | [optional] [default to undefined]
**aiAgentsCount** | **number** | The number of AI projects, Knowledge rooms and Instructions rooms.  The agents of the AI Agents section are not counted. | [optional] [default to undefined]

## Example

```typescript
import { QuotaUsageDto } from '@onlyoffice/docspace-api-sdk';

const instance: QuotaUsageDto = {
    tenantId,
    tenantAlias,
    tenantDomain,
    storageSize,
    usedSize,
    maxRoomAdminsCount,
    roomAdminCount,
    maxUsers,
    usersCount,
    maxRoomsCount,
    roomsCount,
    maxAIAgentsCount,
    aiAgentsCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
