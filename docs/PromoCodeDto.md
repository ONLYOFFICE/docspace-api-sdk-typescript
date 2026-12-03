# PromoCodeDto

The bonus a redeemed promo code credits to the portal.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**PromoCodeStatus**](PromoCodeStatus.md) | Whether the bonus is on the bonus balance already or is credited later. | [optional] [default to undefined]
**amount** | **number** | How much bonus money the code credits, in `currency`. | [optional] [default to undefined]
**currency** | **string** | The three-letter ISO 4217 code of `amount`, in upper case. | [optional] [default to undefined]
**expiresAt** | [**ApiDateTime**](ApiDateTime.md) | The moment the bonus expires; whatever is left of it can no longer be spent after that. It carries its own  offset. Null for a bonus that never expires. | [optional] [default to undefined]

## Example

```typescript
import { PromoCodeDto } from '@onlyoffice/docspace-api-sdk';

const instance: PromoCodeDto = {
    status,
    amount,
    currency,
    expiresAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
