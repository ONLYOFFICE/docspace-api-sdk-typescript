# PeopleQuotaApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**resetUsersQuota**](#resetusersquota) | **PUT** /api/2.0/people/resetquota | Reset a user quota limit|
|[**updateUserQuota**](#updateuserquota) | **PUT** /api/2.0/people/userquota | Change a user quota limit|

# **resetUsersQuota**
> EmployeeFullArrayWrapper resetUsersQuota()

Resets the storage limit of the listed accounts to the portal default. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On a hosted portal, the  tariff must include storage statistics. Otherwise the call returns 402. The call reads only `userIds` from the  body. It skips system accounts without an error. The call changes data. You can repeat it with the same body. It  returns the accounts with the portal default as their limit. The call deletes nothing and frees no space. To set  a limit for an account, use `PUT api/2.0/people/userquota`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-users-quota/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMembersQuotaRequestDto** | **UpdateMembersQuotaRequestDto**|  | |


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleQuotaApi,
    Configuration,
    UpdateMembersQuotaRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleQuotaApi(configuration);

let updateMembersQuotaRequestDto: UpdateMembersQuotaRequestDto; // (optional)

const { status, data } = await apiInstance.resetUsersQuota(
    updateMembersQuotaRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The accounts that now follow the portal default limit |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The tariff of a hosted portal does not include the storage statistics feature |  -  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateUserQuota**
> EmployeeFullArrayWrapper updateUserQuota()

Sets a storage limit for each listed account, instead of the portal default. Pass `quota` as a whole number of  bytes. The value -1 means no limit, and -2 returns the account to the portal default. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  returns 400 if `quota` is not a whole number or is over the storage the tariff allows. On a standalone  installation, it also returns 400 for a value over the portal quota. The call changes data. You can repeat it  with the same body. It skips system accounts without an error. It returns the changed accounts. A limit deletes  nothing and frees no space. While user quotas are on, an account over its limit cannot add more files. To return  accounts to the portal default, use `PUT api/2.0/people/resetquota`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-quota/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMembersQuotaRequestDto** | **UpdateMembersQuotaRequestDto**|  | |


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleQuotaApi,
    Configuration,
    UpdateMembersQuotaRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleQuotaApi(configuration);

let updateMembersQuotaRequestDto: UpdateMembersQuotaRequestDto; // (optional)

const { status, data } = await apiInstance.updateUserQuota(
    updateMembersQuotaRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The accounts whose limit was changed |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The value is not a whole number of bytes, or it exceeds the storage the portal allows |  -  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

