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
import type { DocumentServerLicenseDto } from './document-server-license-dto';

/**
 * The use of the Document Server license.
 */
export interface LicenseQuotaResponseDto {
    /**
     * The users that take a place in the license: the user ID and the date when the place becomes free, in UTC.  Empty if there are none or the Document Server gave no data.
     */
    'userQuota'?: { [key: string]: string; };
    /**
     * The Document Server license. Missing if the Document Server gave no license data.
     */
    'license'?: DocumentServerLicenseDto;
    /**
     * The number of entries in `userQuota`.
     */
    'totalUsers'?: number;
    /**
     * The number of `userQuota` entries whose ID is a GUID, as the IDs of portal accounts are.
     */
    'portalUsers'?: number;
    /**
     * The number of `userQuota` entries with any other ID, such as anonymous users of an external link.
     */
    'externalUsers'?: number;
    /**
     * True if the license sets a number of users and no number of connections. False in every other case,  also when there is no license data.
     */
    'licenseTypeByUsers'?: boolean;
}

