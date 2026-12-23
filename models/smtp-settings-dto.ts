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
 * The mail server the portal sends its letters through.
 */
export interface SmtpSettingsDto {
    /**
     * The host name or address of the mail server. On a cloud portal that has saved no relay of its own every  field of this object comes back empty, because the installation\'s own server is not disclosed - only  `isDefaultSettings` is set there.
     */
    'host'?: string | null;
    /**
     * The port the mail server is reached on - conventionally 25 or 587 without encryption from the start, 465  with it. It is empty when no port was stored, in which case the portal falls back to its own default.
     */
    'port'?: number | null;
    /**
     * The address the letters are sent from, which appears in the From header and is what a reply goes to.
     */
    'senderAddress'?: string | null;
    /**
     * The name shown beside that address in a recipient\'s mailbox.
     */
    'senderDisplayName'?: string | null;
    /**
     * The account the portal signs in to the mail server as, meaningful only while `enableAuth` is `true`.
     */
    'credentialsUserName'?: string | null;
    /**
     * Always empty here: the stored password is never returned, so a client that sends these settings back has  to supply it again rather than echoing what it read.
     */
    'credentialsUserPassword'?: string | null;
    /**
     * Whether the connection to the mail server is encrypted.
     */
    'enableSSL'?: boolean;
    /**
     * Whether the portal signs in to the mail server at all. While it is `false` the credentials above are  ignored and the server is expected to accept mail unauthenticated.
     */
    'enableAuth'?: boolean;
    /**
     * Whether the portal signs in to the mail server with NTLM only, using the user name and password above. While  it is `false` the portal signs in with the same user name and password without asking for NTLM.
     */
    'useNtlm'?: boolean;
    /**
     * Whether the portal is still on the mail configuration of the installation rather than on a relay of its  own. `DELETE api/2.0/smtpsettings/smtp` puts it back to `true`, and while it is `true` on a cloud portal  the fields above are blank rather than showing the installation\'s server.
     */
    'isDefaultSettings'?: boolean;
}

