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
 * [0 - Taken, 1 - No access, 2 - Unsupported format, 3 - Too large]
 */

export const KnowledgeBaseSkipReason = {
    None: 0,
    NoAccess: 1,
    UnsupportedFormat: 2,
    TooLarge: 3,
} as const;

export type KnowledgeBaseSkipReason = typeof KnowledgeBaseSkipReason[keyof typeof KnowledgeBaseSkipReason];



