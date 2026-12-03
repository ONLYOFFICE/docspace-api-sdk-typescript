# AiConfigDto

The AI settings the editor opens with. They follow the portal-wide AI access setting for signed-in users; an  anonymous visitor who opened the document through an external link, and anyone who opens an encrypted file of a  private room, always gets AI disabled.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**disabled** | **boolean** | Whether the editor hides its AI tools. It is set when AI is turned off for the portal, and always for an  anonymous visitor of an external link and for an encrypted file. | [optional] [default to undefined]

## Example

```typescript
import { AiConfigDto } from '@onlyoffice/docspace-api-sdk';

const instance: AiConfigDto = {
    disabled,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
