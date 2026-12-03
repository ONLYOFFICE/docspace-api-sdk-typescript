# CustomerServiceUsageDto

What one wallet service was consumed and cost over the requested period, added up rather than listed.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**service** | **string** | The stable key of the service, which is what the `serviceName` filter of this operation matches on and  what `GET api/2.0/portal/payment/walletservice` looks a service up by. | [optional] [default to undefined]
**title** | **string** | The service name in the portal language, for printing rather than matching. | [optional] [default to undefined]
**serviceUnit** | **string** | What `totalQuantity` counts, in the portal language. AI consumption is reported in tokens here rather  than in the AI credits the service is sold in, so it does not line up with the price list. | [optional] [default to undefined]
**currency** | **string** | The currency `totalAmount` and `price` are expressed in, as a three-letter ISO 4217 code. | [optional] [default to undefined]
**totalQuantity** | **number** | How many units of the service were consumed over the period, in the unit named by `serviceUnit`. | [optional] [default to undefined]
**totalAmount** | **number** | What that consumption cost over the period. It is what was actually charged, so it can differ from  `price` times `totalQuantity` when the price changed inside the period. | [optional] [default to undefined]
**operationCount** | **number** | How many separate charges the total was added up from. The charges themselves are in  `GET api/2.0/portal/payment/customer/operations`. | [optional] [default to undefined]
**price** | **number** | What one unit of the service costs today, not what it cost during the period. It is `0` when the service  is no longer on the installation\'s price list. | [optional] [default to undefined]
**subscription** | **boolean** | Whether the service is billed as a standing subscription rather than per unit consumed. It is derived  from today\'s price list, so it describes the service as it is sold now. | [optional] [default to undefined]
**byok** | **boolean** | Whether the total is AI consumption paid with the portal\'s own provider keys rather than from the wallet. It  is `false` on a total into which that consumption was merged, which mixes the two. | [optional] [default to undefined]
**sources** | [**Array&lt;OperationSourceDto&gt;**](OperationSourceDto.md) | Which sub-accounts of the portal `totalAmount` was taken from, and how much fell on each - the consumption may  be paid partly from the bonuses and partly from the money paid into the wallet. It is `null` on a total the  accounting service reported without the split, or on a total merged from several when one of them had none. | [optional] [default to undefined]

## Example

```typescript
import { CustomerServiceUsageDto } from '@onlyoffice/docspace-api-sdk';

const instance: CustomerServiceUsageDto = {
    service,
    title,
    serviceUnit,
    currency,
    totalQuantity,
    totalAmount,
    operationCount,
    price,
    subscription,
    byok,
    sources,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
