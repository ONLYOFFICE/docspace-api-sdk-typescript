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
 * What the calling account may do with this entry, one flag per action, and the cheapest way to decide which  operations to offer without trying them. The flags already take the room\'s settings and the account\'s role  into account.
 */
export interface FileEntryDtoAllOfSecurity {
    'Read'?: boolean;
    'Comment'?: boolean;
    'FillForms'?: boolean;
    'Review'?: boolean;
    'Create'?: boolean;
    'CreateFrom'?: boolean;
    'Edit'?: boolean;
    'Delete'?: boolean;
    'CustomFilter'?: boolean;
    'EditRoom'?: boolean;
    'Rename'?: boolean;
    'ReadHistory'?: boolean;
    'Lock'?: boolean;
    'EditHistory'?: boolean;
    'CopyTo'?: boolean;
    'Copy'?: boolean;
    'MoveTo'?: boolean;
    'Move'?: boolean;
    'Pin'?: boolean;
    'Mute'?: boolean;
    'EditAccess'?: boolean;
    'Duplicate'?: boolean;
    'SubmitToFormGallery'?: boolean;
    'Download'?: boolean;
    'Convert'?: boolean;
    'CopySharedLink'?: boolean;
    'ReadLinks'?: boolean;
    'Reconnect'?: boolean;
    'CreateRoomFrom'?: boolean;
    'CopyLink'?: boolean;
    'Embed'?: boolean;
    'ChangeOwner'?: boolean;
    'IndexExport'?: boolean;
    'StartFilling'?: boolean;
    'FillingStatus'?: boolean;
    'ResetFilling'?: boolean;
    'StopFilling'?: boolean;
    'OpenForm'?: boolean;
    'EditInternal'?: boolean;
    'EditExpiration'?: boolean;
    'Vectorization'?: boolean;
    'AskAi'?: boolean;
    'UseChat'?: boolean;
    'UpdateXlsx'?: boolean;
    'AnalyzeResponses'?: boolean;
    'CanUseAi'?: boolean;
    'HistoryExport'?: boolean;
    'CreateKnowledgeBase'?: boolean;
}

