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
import type { DistributedTaskStatus } from './distributed-task-status';

/**
 * The task progress response parameters.
 */
export interface TaskProgressResponseDto {
    /**
     * The ID of the queued job. It identifies this run of the job and changes every time the job is started again.
     */
    'id': string | null;
    /**
     * The message of the error that stopped the job. It is empty while the job is running and after a job that  succeeded, and it is the only place where the reason for a failure is reported.
     */
    'error'?: string | null;
    /**
     * The share of the job that is already done, from 0 to 100.
     */
    'percentage': number;
    /**
     * Specifies whether the job has stopped running. This is the field to poll: true means the job will not change  any more, whether it succeeded, failed or was cancelled, and `status` tells which of the three it is.
     */
    'isCompleted': boolean;
    /**
     * The state of the job: `Created` while it waits in the queue, `Running` while it works, `Completed` once it has  finished on its own, `Canceled` after a terminate operation, and `Failted` when it stopped on an error, in  which case `error` carries the reason.
     */
    'status': DistributedTaskStatus;
    /**
     * The IDs of the private rooms that a data deletion or transfer left with the account it took the data from. An  empty list means that every room moved. The field is absent while the job has not handed the rooms over yet, and  for a job that hands over no rooms.
     */
    'keptPrivateRoomIds'?: Array<number> | null;
}



