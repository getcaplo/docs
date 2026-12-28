# Manage members and roles

> Invite people to a workspace, choose and change their roles, restrict invitations to your domains, transfer ownership, and remove members.

Open **Settings**, then **Members**. Every role except Agent can see the list; Owners and Admins invite, change roles and remove people. Each member has one role, and what each role can do is in the [roles table](/concepts/workspaces-and-roles/#members-and-roles). **Role permissions** on the same page shows the full permission matrix.

A workspace has exactly one Owner. The Owner role cannot be given by invitation or role change, only by [transferring ownership](#transfer-ownership).

## Invite members

1. Select **Invite member**.
2. Under **Email addresses**, paste up to 50 addresses, separated by commas or one per line, or select **Upload CSV** to read them from the first column of a CSV file.
3. Choose a **Role**: Admin, Builder, Developer, Supervisor, Agent, Auditor, Viewer or Billing.
4. Select **Send invitations**.

Each person gets an email with a link to sign in and join. An invitation:

* Expires after 7 days. **Resend** on the person’s row sends a new link and restarts the 7 days. **Revoke invitation**, in the row’s **More actions** menu, cancels it.
* Must be accepted by someone signed in with that exact email address, verified by their sign-in provider.
* Is refused for someone who is already a member or already has a pending invitation.

If the workspace [requires SSO](/admin/sso-and-scim/#require-sso), the invitee must sign in through your identity provider to join. With SSO onboarding or SCIM provisioning, people can also join without an invitation; see [SSO and SCIM](/admin/sso-and-scim/).

### Invite people who only answer customers

Give the **Agent** role to someone who only answers the conversations your AI agents hand over. They answer in [Caplo Desk](/channels/caplo-desk/), the inbox Caplo hosts for your team, and see nothing else of the workspace: the console’s **Conversations** page shows them only **Open Caplo Desk**. The role is of use only where Caplo Desk is turned on. Each Agent takes one of your plan’s [Caplo Desk seats](/channels/caplo-desk/#seats), as do Owners, Admins and Supervisors.

To let someone read transcripts and take conversations over in the console too, choose **Supervisor** instead.

### Limit invitations to your domains

Under **Invitation policy**, enter up to 20 **Allowed email domains**, such as `company.com, company.co.uk`, and select **Save changes**. Invitations to any other domain are then refused. Leave it empty to allow any domain. The policy applies to new invitations, not to members who have already joined.

## Change a member’s role

Choose a new role in the member’s **Role** menu and confirm **Change role**. It takes effect on their next action; if you change your own role, your access changes at once. The Owner’s role cannot be changed here.

## Transfer ownership

Only the Owner can transfer ownership, and only to an active member.

1. On your own row, open **More actions** and select **Transfer ownership**.
2. Choose the **New Owner**.
3. Select **Transfer ownership**.

The new Owner gets the Owner role and you become an Admin immediately. The transfer is recorded in the [audit log](/operate/audit-log/). Only the new Owner can transfer it back.

## Remove a member

Open **More actions** on the member’s row, select **Remove member** and confirm. They lose access to this workspace; their other workspace memberships are not affected. To remove the Owner, transfer ownership first.

Removing a member revokes their API keys

Every API key the member created in this workspace is revoked at once, and each revocation is recorded in the [audit log](/operate/audit-log/). Their API clients stay, and so do keys other members added to those clients, so you can add a new key to keep an integration running. See [API keys](/admin/api-keys/#rotate-a-key).

Members provisioned by SCIM are suspended rather than removed when your identity provider deactivates them. Suspension revokes their API keys the same way, and restoring the member does not bring the keys back. See [SCIM provisioning](/admin/sso-and-scim/#scim-provisioning).

## Related

* [Workspaces and roles](/concepts/workspaces-and-roles/)
* [SSO and SCIM](/admin/sso-and-scim/)
* [Audit log](/operate/audit-log/)
