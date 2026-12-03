# GoodwillLotDto

One bonus credit of the portal not spent in full: how much was credited, how much is left, and until when.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**operationId** | **number** | The ID of the accounting operation that credited the bonus; it tells apart two credits of the same amount and  date. | [optional] [default to undefined]
**amount** | **number** | The amount credited, in `currency`. It does not fall as the bonus is spent; `remaining` does. | [optional] [default to undefined]
**remaining** | **number** | The part of `amount` that is left to spend, in `currency`. | [optional] [default to undefined]
**currency** | **string** | The three-character ISO 4217 currency symbol of `amount` and `remaining`. | [optional] [default to undefined]
**date** | [**ApiDateTime**](ApiDateTime.md) | The date and time the bonus was credited. It carries its own offset. | [optional] [default to undefined]
**expiresAt** | [**ApiDateTime**](ApiDateTime.md) | The date and time after which whatever is left of the bonus can no longer be spent. It carries its own offset.  Null for a bonus that never expires. | [optional] [default to undefined]

## Example

```typescript
import { GoodwillLotDto } from '@onlyoffice/docspace-api-sdk';

const instance: GoodwillLotDto = {
    operationId,
    amount,
    remaining,
    currency,
    date,
    expiresAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
