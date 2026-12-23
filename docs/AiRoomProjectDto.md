# AiRoomProjectDto

An AI agent that uses a knowledge base or a skill set as a source.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | ID of the agent, the `id` that the AI agent calls take, such as `GET api/2.0/files/rooms/{id}/sources`. | [default to undefined]
**title** | **string** | Agent title. | [default to undefined]
**logo** | [**LogoDto**](LogoDto.md) | The addresses of the agent logo in four sizes, together with the colour and the built-in cover that are  drawn when no logo was uploaded. An agent without a logo answers with four empty addresses rather than with  null. | [optional] [default to undefined]

## Example

```typescript
import { AiRoomProjectDto } from '@onlyoffice/docspace-api-sdk';

const instance: AiRoomProjectDto = {
    id,
    title,
    logo,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
