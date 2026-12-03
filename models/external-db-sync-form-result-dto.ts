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
 * What happened to one original form while the room was being exported to the external database.
 */
export interface ExternalDbSyncFormResultDto {
    /**
     * The file of the original form whose collected data was exported. It is the form itself, not one of the filled  copies, so the same id can be read with the file operations of the portal.
     */
    'id'?: number;
    /**
     * The name of that form file at the moment of the export. It is empty when the form file no longer exists, which  is also the case in which the export of that entry fails.
     */
    'title'?: string | null;
    /**
     * Whether the data of this form reached the external database. One rejected form does not stop the others, so a  finished job can hold both successful and failed entries.
     */
    'success'?: boolean;
    /**
     * Why this form was not exported. It is empty for a successful entry. For a failed one it is the text of a  refusal, such as a missing form or a lack of rights, a note that the form is not indexed yet, or a generic text  for any other failure.
     */
    'error'?: string | null;
}

