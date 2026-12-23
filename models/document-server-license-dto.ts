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


/**
 * The license of the Document Server.
 */
export interface DocumentServerLicenseDto {
    /**
     * The text of the license file. Missing if only the license fields are known.
     */
    'originalLicense'?: string | null;
    /**
     * Whether the license allows branding.
     */
    'branding'?: boolean;
    /**
     * Whether the license allows customization.
     */
    'customization'?: boolean;
    /**
     * The `timelimited` flag of the license. It can be false for a license that has an end date, such as a trial.
     */
    'timeLimited'?: boolean;
    /**
     * The date when the license starts, in UTC.
     */
    'start_date'?: string;
    /**
     * The date when the license ends, in UTC.
     */
    'end_date'?: string;
    /**
     * Whether the license is a trial.
     */
    'trial'?: boolean;
    /**
     * The ID of the customer that owns the license.
     */
    'customer_id'?: string | null;
    /**
     * The key that identifies the license.
     */
    'resource_key'?: string | null;
    /**
     * The number of users the license allows. 0 if the license does not count users.
     */
    'users_count'?: number;
    /**
     * The number of days after which a user frees the place in the license.
     */
    'users_expire'?: number;
    /**
     * The number of simultaneous connections the license allows. 0 if the license does not count them.
     */
    'connections'?: number;
    /**
     * The signature of the license.
     */
    'signature'?: string | null;
    /**
     * The `docspace_dev` flag of the license. False if the license has no such flag, which can be the case for  a Docs Developer license too.
     */
    'docspace_dev'?: boolean;
    /**
     * Whether the license allows the Automation API.
     */
    'advanced_api'?: boolean;
}

