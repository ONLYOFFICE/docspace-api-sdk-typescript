/* tslint:disable */
/* eslint-disable */
/**
 *
 * (c) Copyright Ascensio System SIA 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 */

// May contain unused imports in some cases
// @ts-ignore
import type { QuotaUsageDto } from './quota-usage-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { TenantIndustry } from './tenant-industry';
// May contain unused imports in some cases
// @ts-ignore
import type { TenantOwnerDto } from './tenant-owner-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { TenantWizardSettingsDto } from './tenant-wizard-settings-dto';

/**
 * Tenant information response
 */
export interface TenantResponseDto {
    /**
     * Gets the date and time when the tenant was created, in UTC.
     */
    'created': string;
    /**
     * Gets the tenant domain name.
     */
    'domain': string | null;
    /**
     * Gets or initializes the custom domain name that is mapped to this tenant.
     */
    'mappedDomain'?: string | null;
    /**
     * Gets or initializes the region where the tenant is hosted.
     */
    'hostedRegion'?: string | null;
    /**
     * Gets the industry type associated with the tenant.  Represents the business or organizational sector that the tenant operates in.
     */
    'industry': TenantIndustry;
    /**
     * Gets the language code of the tenant.
     */
    'language': string | null;
    /**
     * Gets or sets the name of the tenant.
     */
    'name': string | null;
    /**
     * Gets the unique identifier of the tenant owner.
     */
    'ownerId': string;
    /**
     * Gets or sets the unique identifier for the payment associated with the tenant.
     */
    'paymentId'?: string | null;
    /**
     * Gets or initializes the identifier of the partner associated with the tenant.
     */
    'partnerId'?: string | null;
    /**
     * Gets the portal alias name used to identify and access the tenant.  This is the subdomain or unique identifier portion of the portal URL.
     */
    'portalName': string | null;
    /**
     * Gets the tenant status.
     */
    'status': string | null;
    /**
     * Gets the unique identifier of the tenant.
     */
    'tenantId': number;
    /**
     * Gets or initializes the IANA time zone identifier for the tenant.
     */
    'timeZoneId': string | null;
    /**
     * Gets the display name of the tenant\'s time zone.
     */
    'timeZoneName': string | null;
    /**
     * Gets or sets the quota usage information for the tenant.  Contains details about storage, paid users, guests, rooms, AI rooms, and their respective limits.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise.
     */
    'quotaUsage'?: QuotaUsageDto;
    /**
     * Gets the custom quota value for the tenant in bytes.  Returns -1 if the quota is unlimited (when MaxTotalSize is long.MaxValue).  Returns the custom quota if it\'s enabled and less than or equal to the tariff\'s maximum total size.  Otherwise, returns the tariff\'s maximum total size.
     */
    'customQuota': number;
    /**
     * Gets or initializes the tenant owner information.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise.  Also missing if the account of the owner is not found.
     */
    'owner'?: TenantOwnerDto;
    /**
     * Gets or initializes the wizard settings for the tenant.  Contains the completion status of the setup wizard and its date.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise.
     */
    'wizardSettings'?: TenantWizardSettingsDto;
}



