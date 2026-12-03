# AiTemplatesList200ResponseAgentsInner

An agent of the catalog.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The template\'s id: its path in the catalog. | [default to undefined]
**kind** | **string** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**description** | **string** |  | [default to undefined]
**category** | **string** | The category the template is listed under. | [default to undefined]
**color** | **string** | The colour the room is drawn in, six hexadecimal digits without `#`, as `POST api/2.0/files/rooms` takes it. | [optional] [default to undefined]
**cover** | **string** | The id of the built-in room cover drawn on the room, one of `GET api/2.0/files/rooms/covers`. | [optional] [default to undefined]
**instructions** | **string** | The agent\'s instructions to the chat. | [default to undefined]
**skills** | **Array&lt;string&gt;** | The ids of the skill set templates the agent is linked to. | [default to undefined]
**knowledges** | **Array&lt;string&gt;** | The ids of the knowledge base templates the agent is linked to. | [default to undefined]

## Example

```typescript
import { AiTemplatesList200ResponseAgentsInner } from '@onlyoffice/docspace-api-sdk';

const instance: AiTemplatesList200ResponseAgentsInner = {
    id,
    kind,
    name,
    description,
    category,
    color,
    cover,
    instructions,
    skills,
    knowledges,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
