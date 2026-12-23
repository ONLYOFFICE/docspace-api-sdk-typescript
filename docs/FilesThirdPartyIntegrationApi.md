# ThirdPartyIntegrationApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**deleteThirdParty**](#deletethirdparty) | **DELETE** /api/2.0/files/thirdparty/{providerId} | Remove a third-party account|
|[**getAllProviders**](#getallproviders) | **GET** /api/2.0/files/thirdparty/providers | Get all third-party providers|
|[**getBackupThirdPartyAccount**](#getbackupthirdpartyaccount) | **GET** /api/2.0/files/thirdparty/backup | Get the third-party backup folder|
|[**getCapabilities**](#getcapabilities) | **GET** /api/2.0/files/thirdparty/capabilities | Get third-party provider capabilities|
|[**getCommonThirdPartyFolders**](#getcommonthirdpartyfolders) | **GET** /api/2.0/files/thirdparty/common | Get common third-party folders|
|[**getThirdPartyAccounts**](#getthirdpartyaccounts) | **GET** /api/2.0/files/thirdparty | Get the third-party accounts|
|[**saveThirdParty**](#savethirdparty) | **POST** /api/2.0/files/thirdparty | Connect a third-party account|
|[**saveThirdPartyBackup**](#savethirdpartybackup) | **POST** /api/2.0/files/thirdparty/backup | Connect the third-party backup storage|

# **deleteThirdParty**
> StringWrapper deleteThirdParty()

Disconnects a third-party storage account from the portal and returns the ID of its folder. The ID has the  `provider-accountId` form of third-party entries, not the numeric `providerId`. Requires the right to delete the  account folder, which the user who connected the account has. Other callers get 403. The call changes data and  cannot be undone. It deletes nothing at the storage service, and the files stay there. The portal deletes its  link to them, the stored credentials, and the sharing records and tags of its entries. If the account is the  backup storage of `POST api/2.0/files/thirdparty/backup`, the call also deletes the backup schedule. If a room  stands on the account, the call returns 403. To disconnect such an account, delete the room. If no account has  this `providerId`, the call returns 404. So a repeated call also returns 404.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-third-party/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **providerId** | [**number**] | The ID of the connected third-party storage account, as `providerId` of `GET api/2.0/files/thirdparty`. | defaults to undefined|


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

let providerId: number; //The ID of the connected third-party storage account, as `providerId` of `GET api/2.0/files/thirdparty`. (default to undefined)

const { status, data } = await apiInstance.deleteThirdParty(
    providerId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The ID of the folder that stood for the removed account |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller neither connected the account nor has the right to delete the folder it stands for |  -  |
|**404** | No third-party account with this ID exists on the portal |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAllProviders**
> ProviderArrayWrapper getAllProviders()

Returns the third-party storage services that the portal configuration lists, with the data of a connection form.  With `excludewebdav=true`, the list has only the OAuth services. Any signed-in user can call it. A guest gets an  empty array instead of an error. The call is read-only. The array is also empty while third-party storage is turned off for  the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. The list also has OAuth services whose app is not  set up, with `connected` false. To list the accounts of the caller, use `GET api/2.0/files/thirdparty`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-providers/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **excludewebdav** | [**boolean**] | Set to true to leave out the whole WebDAV family, the kDrive and Yandex presets included, and keep only the  services that authenticate through OAuth 2.0; false lists all of them. | (optional) defaults to undefined|


### Return type

**ProviderArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

let excludewebdav: boolean; //Set to true to leave out the whole WebDAV family, the kDrive and Yandex presets included, and keep only the  services that authenticate through OAuth 2.0; false lists all of them. (optional) (default to undefined)

const { status, data } = await apiInstance.getAllProviders(
    excludewebdav
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The storage services this portal can connect |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getBackupThirdPartyAccount**
> ThirdPartyFolderWrapper getBackupThirdPartyAccount()

Returns the root folder of the third-party storage account where the portal saves scheduled and manual backups.  A portal has at most one such account. A DocSpace admin connects it with `POST api/2.0/files/thirdparty/backup`.  Any signed-in user can call it. The call is read-only. The body is `null` with status 200 if no backup account is  connected or the caller cannot read its folder. The answer does not tell these cases apart. The folder operations  accept the returned `id`. The `title` is the title of the account. The list of `GET api/2.0/files/thirdparty`  does not have this account. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-third-party-account/).

### Parameters
This endpoint does not have any parameters.


### Return type

**ThirdPartyFolderWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

const { status, data } = await apiInstance.getBackupThirdPartyAccount();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The root folder of the backup storage account, or null when none is connected |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getCapabilities**
> ArrayArrayWrapper getCapabilities()

Returns the third-party storage services that the portal can connect, in a short form. Each element is an array.  Its first item is the value to send as `providerKey` to `POST api/2.0/files/thirdparty`. The OAuth services are  `Box`, `DropboxV2`, `GoogleDrive`, and `OneDrive`. Their second and third items are the OAuth client ID and redirect  URL. With them, you can build the address of the consent screen. A service that uses a login and password  (`SharePoint`, `WebDav`, `kDrive`, or `Yandex`) has a one-item array. The list has only the services turned on in  the portal configuration. It also skips an OAuth service whose app is not set up. Any signed-in user can call it.  A guest gets an empty array instead of an error. The call is read-only. The array is also empty while third-party storage is  turned off for the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. For display names, WebDAV presets,  and the flags of a connection form, use `GET api/2.0/files/thirdparty/providers`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-capabilities/).

### Parameters
This endpoint does not have any parameters.


### Return type

**ArrayArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

const { status, data } = await apiInstance.getCapabilities();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The provider keys, each with the OAuth client ID and redirect URL where the service uses OAuth |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getCommonThirdPartyFolders**
> ThirdPartyFolderArrayWrapper getCommonThirdPartyFolders()

Returns the third-party storage accounts of the legacy Common section, as folder entries. Each entry stands for  one account, and the folder operations can browse it. Any signed-in user can call it. The call skips accounts  whose folder the caller cannot read, so the list differs between users. The call is read-only. It returns a  plain array without paging. In most portals the array is empty, and that is not an error. The reason is that  `POST api/2.0/files/thirdparty` attaches accounts to the Rooms section, not to Common. So only accounts from an  older portal appear here. The array is also empty if third-party storage is turned off or no storage service is  set up. For the caller\'s own accounts in any section, use `GET api/2.0/files/thirdparty`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-common-third-party-folders/).

### Parameters
This endpoint does not have any parameters.


### Return type

**ThirdPartyFolderArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

const { status, data } = await apiInstance.getCommonThirdPartyFolders();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The third-party accounts attached to the Common section, as folder entries |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getThirdPartyAccounts**
> ThirdPartyAccountArrayWrapper getThirdPartyAccounts()

Returns the third-party storage accounts that the caller connected, one element per account. Any signed-in user  can call it. The list skips the accounts of other users. It also skips the backup account of  `GET api/2.0/files/thirdparty/backup`, even for a DocSpace admin. The call is read-only. It returns a plain array  without paging and in no fixed order. An empty array means that the caller connected nothing. The response has  no credentials. To browse an account, take its folder ID from `GET api/2.0/files/@root`. The answer of  `POST api/2.0/files/thirdparty` also has it.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-accounts/).

### Parameters
This endpoint does not have any parameters.


### Return type

**ThirdPartyAccountArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

const { status, data } = await apiInstance.getThirdPartyAccounts();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The third-party accounts the caller has connected |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveThirdParty**
> ThirdPartyFolderWrapper saveThirdParty()

Connects a third-party storage account as room storage, or re-authenticates the caller\'s account with  `providerId`. It returns the root folder of the account. Third-party storage must be turned on with  `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data.  It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new  account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A  `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the  same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle`  or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a  needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the  service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new  account, a title that is empty after the call removes invalid characters also returns 403. If no account has the  `providerId`, the call returns 404. To create a room on the account, use  `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use  `POST api/2.0/files/thirdparty/backup`. If the service does not answer the check of the credentials, the call  returns 502 and saves nothing.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **thirdPartyRequestDto** | **ThirdPartyRequestDto**|  | |


### Return type

**ThirdPartyFolderWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration,
    ThirdPartyRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

let thirdPartyRequestDto: ThirdPartyRequestDto; // (optional)

const { status, data } = await apiInstance.saveThirdParty(
    thirdPartyRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The root folder of the connected account |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `customerTitle` or `providerKey`, `providerId` is neither a number nor a numeric string, or, for a new account, `providerKey` names no known storage service, the `token` or `password` the service needs is missing, or `url` is missing or is not an HTTP address for a service that needs it |  -  |
|**403** | The caller cannot create rooms, the portal-wide third-party switch is off or no storage service is enabled, the title of a new account is empty once invalid characters are removed, the service rejects the credentials, or `providerId` names an account connected by another member |  -  |
|**404** | `providerId` names no third-party account on the portal |  -  |
|**502** | The storage service did not answer when the credentials were checked; nothing is saved |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveThirdPartyBackup**
> ThirdPartyFolderWrapper saveThirdPartyBackup()

Connects the third-party storage account where the portal saves backups, and returns its root folder. Third-party  storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires a DocSpace admin. Other callers get 403.  The call changes data. A portal has one backup account. A second call re-authenticates and renames that account  instead of adding one. So you can repeat the call with the same body if it has no `token`. A `token` is a  one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`.  The credentials follow the rules of `POST api/2.0/files/thirdparty`. The call checks them at the service before  it saves anything. So wrong credentials leave the current account unchanged. The call returns 400 if  `providerKey` names no known service or a needed `url` is missing. While no backup account exists, a missing  `token` or `password` also returns 400. The call returns 403 if third-party storage is turned off or the service  rejects the credentials. While no backup account exists, a title that is empty after the call removes invalid  characters also returns 403. The list of `GET api/2.0/files/thirdparty` does not have this account. To read it,  use `GET api/2.0/files/thirdparty/backup`. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`. If  the service does not answer the check of the credentials, the call returns 502 and saves nothing.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party-backup/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **thirdPartyBackupRequestDto** | **ThirdPartyBackupRequestDto**|  | |


### Return type

**ThirdPartyFolderWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesThirdPartyIntegrationApi,
    Configuration,
    ThirdPartyBackupRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesThirdPartyIntegrationApi(configuration);

let thirdPartyBackupRequestDto: ThirdPartyBackupRequestDto; // (optional)

const { status, data } = await apiInstance.saveThirdPartyBackup(
    thirdPartyBackupRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The root folder of the backup storage account |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, `providerKey` names no known storage service, `url` is missing or is not an HTTP address for a service that needs it, or, while no backup account is connected yet, the `token` or `password` the service needs is missing |  -  |
|**403** | The caller is not a DocSpace administrator, the portal-wide third-party switch is off or no storage service is enabled, the service rejects the credentials, or, while no backup account is connected yet, the title is empty once invalid characters are removed |  -  |
|**502** | The storage service did not answer when the credentials were checked; nothing is saved |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

