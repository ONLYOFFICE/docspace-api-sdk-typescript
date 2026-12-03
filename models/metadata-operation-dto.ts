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
 * The cascade metadata assignment operation status.
 */
export interface MetadataOperationDto {
    /**
     * The operation ID.
     */
    'id'?: string | null;
    /**
     * The operation progress percentage.
     */
    'progress'?: number;
    /**
     * Specifies if the operation is completed.
     */
    'isCompleted'?: boolean;
    /**
     * Why the operation failed: the text of a refusal, such as a missing folder or a lack of rights, or a generic text  for any other failure, a cancelled pass included. Null while it runs and after it succeeds.
     */
    'error'?: string | null;
    /**
     * The IDs of the metadata templates the operation propagates to the subtree. Empty when there is no operation to  report, so the answer describes nothing in progress.
     */
    'templateIds'?: Array<number> | null;
}

