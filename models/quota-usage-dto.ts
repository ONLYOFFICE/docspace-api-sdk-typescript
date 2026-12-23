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
 * The quota of a portal and how much of it is used.
 */
export interface QuotaUsageDto {
    /**
     * The ID of the portal.
     */
    'tenantId'?: number;
    /**
     * The short name of the portal.
     */
    'tenantAlias'?: string | null;
    /**
     * The domain name of the portal: the custom domain if one is mapped to the portal.
     */
    'tenantDomain'?: string | null;
    /**
     * The storage limit of the portal, in bytes. 9223372036854775807 if the plan sets no limit.
     */
    'storageSize'?: number;
    /**
     * The storage the portal uses, in bytes.
     */
    'usedSize'?: number;
    /**
     * The largest allowed number of paid users: the owner, DocSpace admins and room admins.  2147483647 if the plan sets no limit.
     */
    'maxRoomAdminsCount'?: number;
    /**
     * The number of paid users: the owner, DocSpace admins and room admins. Disabled accounts are not counted.
     */
    'roomAdminCount'?: number;
    /**
     * The largest allowed number of guests. -1 means no limit.
     */
    'maxUsers'?: number;
    /**
     * The number of guests. Disabled accounts are not counted, and neither are accounts of the user type.
     */
    'usersCount'?: number;
    /**
     * The largest allowed number of rooms. -1 means no limit.
     */
    'maxRoomsCount'?: number;
    /**
     * The number of rooms, form rooms and private rooms included.  Archived rooms, room templates and the rooms counted in `aiAgentsCount` are left out.
     */
    'roomsCount'?: number;
    /**
     * The largest allowed value of `aiAgentsCount`. -1 means no limit.
     */
    'maxAIAgentsCount'?: number;
    /**
     * The number of AI projects, Knowledge rooms and Instructions rooms.  The agents of the AI Agents section are not counted.
     */
    'aiAgentsCount'?: number;
}

