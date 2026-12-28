# Audit log

> What the workspace audit log records, who can read it, and how to search and filter it.

The audit log is a history of administrative and sensitive actions in a workspace, newest first. Open **Settings**, then **Audit log** (under **Advanced**).

Owners, Admins and Auditors can read it. Nobody can change or delete an entry, and entries never contain secret values.

## What is recorded

Each entry shows the action, who did it, what it changed and when, in your own time zone. An action that was refused is marked **Denied**. A participant reveal also shows the reason the member gave.

Who did it is one of:

* A member, by name. Someone who has left is marked “former member”.
* An API client, by name.
* **Caplo**, for what happened on its own. The action then says why in brackets, such as “Conversation erased (data retention policy)” or a campaign that paused itself.

| Area                     | Actions recorded                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace                | Workspace created, details updated, paused and resumed, ownership transferred, Fast decisions provider changed.                                                                                                                                                                                                                                                                          |
| Members                  | Invitations sent, resent and revoked, members joined, role changes, removals, invitation policy changes.                                                                                                                                                                                                                                                                                 |
| Sign-in and SSO          | Sign-in policy changes, identity connections created, changed, activated and removed, domains added, verified and removed, SCIM settings, token rotations and provisioned users, members who joined through SSO.                                                                                                                                                                         |
| API access               | API clients created, keys created and revoked.                                                                                                                                                                                                                                                                                                                                           |
| Secrets and integrations | Workspace secrets created, rotated and deleted; package secrets set, removed, bound and unbound; remote MCP server connections created, changed, removed and authorized.                                                                                                                                                                                                                 |
| Channels                 | Website channel analytics consent changes, with the member’s confirmation when storage no longer waits for consent.                                                                                                                                                                                                                                                                      |
| Conversations            | Conversations taken over and returned, team replies sent, notes added, files opened, conversation erasures.                                                                                                                                                                                                                                                                              |
| Campaigns                | Campaigns created, scheduled, started, paused by a member or automatically, resumed, stopped, unscheduled and deleted; lists created, imported and deleted, and written consent to AI voice calls confirmed at import; sending rules changed; Do Not Call registry subscription changed and downloads imported; numbers added to, imported into and removed from the calls opt-out list. |
| Data and voice           | Data retention changes, call limit changes, [voice recording](/operate/call-recording/) turned on or off or its notice changed, **Capture trace content** turned on or off, and **Call recording accessed** each time someone plays a recording.                                                                                                                                         |
| Billing                  | Spend budgets created, changed and deleted.                                                                                                                                                                                                                                                                                                                                              |
| Customer identity        | Changes to customer identity connections, policies and settings, account links created, and revocations.                                                                                                                                                                                                                                                                                 |

Retention changes and call duration changes are recorded before they take effect. If Caplo cannot write the entry, the action is refused and the console says that nothing was changed.

## Search and filter

The page shows 50 entries at a time. The arrows at the top right turn the pages, and **rows** beside them sets how many a page holds. The address in your browser holds your search, filters and page size, so you can bookmark or share a view. Every filter covers the whole log, not only the entries on the page:

* **Search audit log**: finds an action, person or resource. Type at least 2 characters.
* **Action**: one of the listed actions, such as **Member role changed**, **Voice recording changed** or **API key revoked**.
* **Resource**: the kind of thing changed, such as **Member**, **Conversation**, **API client** or **Data retention**.
* **Person**: who made the change.
* **Date range**: whole days in the workspace time zone, set in [General settings](/admin/workspace-settings/#general).
* **Show automatic entries**: also lists what nobody did by hand, such as the conversations the retention policy deleted overnight. It is off at first, so the list stays readable. It turns on by itself while you search or choose an **Action**.

The **Action** list offers the most common actions. To find others, such as secret or budget changes, search for them.

To see what retention deleted, tick **Show automatic entries**, or choose the action **Conversation erased**.

The console has no export of the audit log. On Enterprise, ask [Caplo support](/resources/support/) for an export.

## Related

* [Workspaces and roles](/concepts/workspaces-and-roles/)
* [Data retention and privacy](/operate/data-and-privacy/)
* [Work in the Conversations inbox](/operate/conversations-inbox/)
