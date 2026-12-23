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
import type { RecaptchaType } from './recaptcha-type';
// May contain unused imports in some cases
// @ts-ignore
import type { TenantStatus } from './tenant-status';

/**
 * The request parameters for managing a portal.
 */
export interface TenantModel {
    /**
     * The portal name.
     */
    'portalName'?: string | null;
    /**
     * The tenant ID.
     */
    'tenantId'?: number | null;
    /**
     * The affiliate ID.
     */
    'affiliateId'?: string | null;
    /**
     * The partner ID.
     */
    'partnerId'?: string | null;
    /**
     * The portal campaign.
     */
    'campaign'?: string | null;
    /**
     * The first name of the portal owner.
     */
    'firstName'?: string | null;
    /**
     * The email address of the portal owner.
     */
    'email'?: string | null;
    /**
     * The tenant industry.
     */
    'industry'?: number;
    /**
     * The portal language.
     */
    'language'?: string | null;
    /**
     * The last name of the portal owner.
     */
    'lastName'?: string | null;
    /**
     * The name for the storage module to be configured.
     */
    'module'?: string | null;
    /**
     * The password of the portal owner.
     */
    'password'?: string | null;
    /**
     * The password hash.
     */
    'passwordHash'?: string | null;
    /**
     * The phone numberr of the portal owner.
     */
    'phone'?: string | null;
    /**
     * The user\'s response to the CAPTCHA challenge.
     */
    'recaptchaResponse'?: string | null;
    /**
     * The type of CAPTCHA validation used.
     */
    'recaptchaType'?: RecaptchaType;
    /**
     * The portal region.
     */
    'region'?: string | null;
    /**
     * The portal AWS region.
     */
    'awsRegion'?: string | null;
    /**
     * The tenant status.
     */
    'status'?: TenantStatus;
    /**
     * Specifies whether to send the welcome email to the user or not.
     */
    'skipWelcome'?: boolean;
    /**
     * The portal time zone name.
     */
    'timeZoneName'?: string | null;
    /**
     * Specifies if the ONLYOFFICE newsletter is allowed or not.
     */
    'spam'?: boolean;
    /**
     * Specifies if the calls are available for the current tenant or not.
     */
    'calls'?: boolean;
    /**
     * The application key.
     */
    'appKey'?: string | null;
    /**
     * Specifies whether the access to the space management is limited or not.
     */
    'limitedAccessSpace'?: boolean;
    /**
     * The serialized third party profile.
     */
    'thirdPartyProfile'?: string | null;
    /**
     * The type of authentication provider (e.g., internal, Google, Azure).
     */
    'provider'?: string | null;
    /**
     * The access token used for authentication with external providers.
     */
    'accessToken'?: string | null;
    /**
     * The authorization code used for obtaining OAuth tokens.
     */
    'codeOAuth'?: string | null;
}



