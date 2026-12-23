# EmailApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**changeUserEmail**](#changeuseremail) | **PUT** /api/2.0/people/{userId}/email | Change a user email|
|[**sendEmailChangeInstructions**](#sendemailchangeinstructions) | **POST** /api/2.0/people/email | Send instructions to change email|

# **changeUserEmail**
> EmployeeFullWrapper changeUserEmail(changeEmailRequest)

Sets a new email address for an account. This is the last step of an email change. Sign the request with the  confirmation token from the emailed link. An expired token, or the token of an earlier link, returns 401. The  account must be `Active`. Otherwise the call returns 403. Only the portal owner can change the address of the portal owner. If no account  has the ID, the call returns 404. Pass the address in `email`, or encrypted in `encEmail` as the link has it.  The call returns 400 if the address is empty or malformed. The call changes data. You can repeat it with the  same body and token. It saves a new address in lowercase and marks the account `Activated`. An address equal to  the current one changes nothing. To send the link, use `POST api/2.0/people/email`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/change-user-email/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **changeEmailRequest** | **ChangeEmailRequest**| The new address, in plain text or in the encrypted form the confirmation link carries. | |
| **userId** | [**string**] | The ID of the account whose address is set, taken from the route. It has to match the account the  confirmation token was issued for, and the account has to be active. | defaults to undefined|


### Return type

**EmployeeFullWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleEmailApi,
    Configuration,
    ChangeEmailRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleEmailApi(configuration);

let userId: string; //The ID of the account whose address is set, taken from the route. It has to match the account the  confirmation token was issued for, and the account has to be active. (default to undefined)
let changeEmailRequest: ChangeEmailRequest; //The new address, in plain text or in the encrypted form the confirmation link carries.

const { status, data } = await apiInstance.changeUserEmail(
    userId,
    changeEmailRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The profile with its new address |  * X-RateLimit-Limit - Rate limit: 5 requests per 15 minutes per user/IP. <br>  * X-RateLimit-Remaining - Requests remaining in the current 15-minute window. <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The user ID is empty, or the address is missing or malformed |  -  |
|**403** | The account is not active, or only its owner may change this address |  -  |
|**404** | No account has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After - Seconds to wait before retrying (5 req / 15 min limit per user/IP). <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **sendEmailChangeInstructions**
> StringWrapper sendEmailChangeInstructions()

Changes the email address of an account, or sends a link that confirms the change. If the caller is not a  DocSpace admin, the call emails a link to the new address. The address changes only when they follow the link  to `PUT api/2.0/people/{userId}/email`. A DocSpace admin changes the address of any account immediately. The  call then marks the account not activated, ends its sessions, and emails it activation instructions. If a  DocSpace admin changes the address back to one that recently got activation instructions, the call sends  nothing. The link of that email still works. Any signed-in user can call it for their own account. Another  account requires a DocSpace admin, and other callers get 403. Only the portal owner can change the address of  the portal owner. The same applies to another DocSpace admin. If the account does not exist, is disabled, or  is a pending invitation, the call returns 404. The call returns 400 if the address is empty or malformed. It  also returns 400 if any account has the address, even this one. The call changes data. A repeated call by a  DocSpace admin returns 400. For other callers, each call emails a new link, and the earlier link stops working.  The portal limits the rate of these calls. It returns a message for the user with the address.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/send-email-change-instructions/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMemberRequestDto** | **UpdateMemberRequestDto**|  | |


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleEmailApi,
    Configuration,
    UpdateMemberRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleEmailApi(configuration);

let updateMemberRequestDto: UpdateMemberRequestDto; // (optional)

const { status, data } = await apiInstance.sendEmailChangeInstructions(
    updateMemberRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The message stating which address the letter was sent to |  * X-RateLimit-Limit - Rate limit: 5 requests per 15 minutes per user/IP. <br>  * X-RateLimit-Remaining - Requests remaining in the current 15-minute window. <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The user ID is empty, the address is missing, malformed, already taken, or equal to the current one |  -  |
|**403** | The caller may not change the address of that account |  -  |
|**404** | The account does not exist, is disabled, or is a pending invitation |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After - Seconds to wait before retrying (5 req / 15 min limit per user/IP). <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

