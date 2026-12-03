# AiSkillsGenerate200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | The skill\'s title: the one given, or the one the model chose. | [default to undefined]
**name** | **string** | The skill\'s name as written in the frontmatter; the file is saved as `<name>.md`. | [default to undefined]
**content** | **string** | The whole Markdown file, frontmatter included. Nothing is saved. | [default to undefined]

## Example

```typescript
import { AiSkillsGenerate200Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiSkillsGenerate200Response = {
    title,
    name,
    content,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
