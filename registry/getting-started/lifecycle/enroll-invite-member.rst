.. Lesson 5a, for Registry 5.2.0. Laura walked through it on the workshop kit,
   Jan 1, 2027. Follows the workshop deck's Section 4 (h4a, h4b, h4b2, h4c).
   The email templates are in the lesson itself, so it doesn't depend on recipe
   CM-01, which is unpublished.

.. _gs-enroll-invite-member:

Invite a New Member
===================

.. sidebar:: On this page

   .. contents::
      :local:
      :depth: 1

**Module:** 5, Enrollment · **Learning paths:** Enterprise (Redcurrant
University) · **Features section:** :ref:`lifecycle-enrollment-flows` ·
**Registry:** v5.2.0

The scenario
------------

Jordan Invitee starts at Redcurrant University next month and isn't in the HR
file yet. Some of the university's systems need to be set up before the first
day, though, and they rely on Registry to know who Jordan is. So Jordan needs
to be in Registry now.

Ruth Spence has retired, but she's agreed to help run Redcurrant's Registry.
She'll send Jordan an invitation. Jordan accepts it by email and adds their
pronouns, and then Ruth approves. At the end, Jordan is a member of
Faculty/Staff, with an RU ID and a username.

What you'll learn
-----------------

- How an **Enrollment Flow** is built from **steps**, and how each step
  belongs to one **actor**: the petitioner, the enrollee or the approver. See
  :ref:`lifecycle-enrollment-flows`.
- How a **petition** records an enrollment as it moves from person to person.
- How **Message Templates** tell each person that it's their turn. See
  :ref:`personalization-message-templates`.
- How a new person gets everything you've already set up, such as identifiers
  and group memberships, without anyone asking for it.

Ingredients
-----------

- Completed: :ref:`gs-module-2` (Ruth is in your CO, and can log in),
  :ref:`gs-module-3` (there's a Faculty/Staff COU) and :ref:`gs-module-4` (new
  people get an RU ID and a username)
- The workshop kit running, and you signed in as the administrator (see
  :ref:`gs-before-you-begin`)
- **Two browsers**, or one browser and a private window: one for Ruth, one for
  Jordan (see :ref:`gs-other-people`)
- No plugins to activate (the enrollment steps in this lesson are core)

Steps at a glance
-----------------

Select a card to jump to that step.

.. grid:: 1 2 3 3
   :gutter: 3

   .. grid-item-card:: 1. Prepare
      :link: gs-invite-step-flow
      :link-type: ref

      See the flow you'll build: four steps, three actors.

   .. grid-item-card:: 2. Get Ruth ready
      :link: gs-invite-step-ruth
      :link-type: ref

      Make Ruth an administrator, with a verified email.

   .. grid-item-card:: 3. Write the emails
      :link: gs-invite-step-emails
      :link-type: ref

      Create three message templates.

   .. grid-item-card:: 4. Create the flow
      :link: gs-invite-step-create
      :link-type: ref

      Set up the Enrollment Flow's properties.

   .. grid-item-card:: 5. Add the steps
      :link: gs-invite-step-steps
      :link-type: ref

      Add four steps, and say who does each one.

   .. grid-item-card:: 6. Run it
      :link: gs-invite-step-run
      :link-type: ref

      Ruth invites, Jordan accepts, Ruth approves.

Then :ref:`check your work <getting-started/lifecycle/enroll-invite-member:Check your work>`.

Step details
------------

Each step shows what to do. Select a heading marked ▸ to see why, or what to
do if something looks different.

.. _gs-invite-step-flow:

1. Prepare: See the flow you'll build
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An **Enrollment Flow** is the path someone follows to join a CO. You build it
from steps. Each step does one job, and one person does it:

.. list-table::
   :header-rows: 1
   :widths: 10 45 20 25

   * - Step
     - What happens
     - Who does it
     - Actor
   * - 1
     - Enter Jordan's name and email address
     - Ruth
     - Petitioner
   * - 2
     - Accept the invitation
     - Jordan
     - Enrollee
   * - 3
     - Add pronouns
     - Jordan
     - Enrollee
   * - 4
     - Approve the new member
     - Ruth
     - Approver

- The **petitioner** starts the enrollment.
- The **enrollee** is the person who's joining.
- The **approver** decides whether they can.

When the next step belongs to someone else, Registry **hands off**: it emails
that person a link to continue. Here that happens twice, before step 2 and
before step 4.

Each time someone uses the flow, Registry creates a **petition**. It keeps the
information collected along the way, and a history of who did what.

.. dropdown:: When does Jordan get a person record?
   :icon: question

   At the very end. Until the enrollment finishes, what Ruth and Jordan enter
   stays in the petition. If Jordan declines, or Ruth doesn't approve, no one
   is added to your CO.

.. dropdown:: Why is Ruth the one inviting, and not you?
   :icon: question

   This flow is for the CO's own administrators, and Registry checks that the
   person starting it is in the CO. You're signed in as ``admin``, the
   Platform Administrator, who isn't a person in Redcurrant University.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`lifecycle-enrollment-flows`

.. _gs-invite-step-ruth:

2. Get Ruth ready
~~~~~~~~~~~~~~~~~

Ruth needs two things before she can invite and approve people: permission,
and an email address that Registry trusts. Do this as the administrator, in
Redcurrant University.

**Make Ruth an administrator**

People in the ``CO:admins`` group are the CO's administrators.

#. Open **Structure > Groups** and select ``CO:admins``.
#. Open its **Group Members** tab.
#. In the box under **Add member**, start typing ``Spence``, and select Ruth
   Spence from the list that appears.
#. A form opens with Ruth's name already filled in. Leave **Valid From** and
   **Valid Through** empty, and save.
#. Close the dialog with the **X**. It stays open after you save.

.. figure:: /comanage-files/registry_v5.2/orgStructure/Add_CO_Admin.png
   :alt: The Group Members tab of CO:admins. Spence is typed in the Add member box, and Ruth Spence appears in the list below it with her email address and identifiers
   :width: 100%

   Typing in the **Add member** box finds people in your CO. It doesn't search
   the table below it.

**Give Ruth a verified email address**

Registry will email Ruth when there's someone to approve, and it only sends
that message to a verified address.

#. Find Ruth: type ``Spence`` in the search box at the top.
#. On the **Properties** tab of her person record, select **Add Attribute**,
   then **Email Address**.
#. Enter ``ruth.spence@redcurrant.example``, choose the type **Official**, and
   save.
#. At the upper right of the same dialog, select **Force Verify**.

.. figure:: /comanage-files/registry_v5.2/people/Attribute_email_force_verify.png
   :alt: Ruth Spence's email address after it's saved, with Verified set to No, and Force Verify at the upper right, beside Delete
   :width: 100%

   **Force Verify** is beside Delete, once the address has been saved.

.. important::

   **Don't skip the verified email.** In 5.2.0, if an approver doesn't have
   one, the enrollment stops with "An Internal Error Has Occurred" when Jordan
   finishes step 3.

.. dropdown:: Why "Force" Verify?
   :icon: info

   Usually people show that an address is theirs, for example by entering a
   code sent to it. Force Verify lets an administrator vouch for the address
   instead. You only need to do it once for each address.

.. _gs-invite-step-emails:

3. Write the emails
~~~~~~~~~~~~~~~~~~~

Registry sends three emails in this flow. You write each one once, as a
**Message Template**, and then attach it where it's used.

.. dropdown:: Are these templates already in your list?
   :icon: question

   You'll have them if you did the workshop slides in this CO. Use those
   instead of adding more. Open each one and check it against the values below,
   including the message itself, because yours may be a little different.

Open **Configuration > Message Templates** and select **Add a New Message
Template**. Fill in the form with the values for message 1, and save. Then do
the same for messages 2 and 3.

**MESSAGE 1: The invitation**

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Field
     - Value
   * - Description
     - ``Redcurrant Invitation``
   * - Status
     - Active
   * - Context
     - Enrollment Handoff
   * - Message Format
     - Plain Text
   * - Message Subject
     - ``You are invited to join (@CO_NAME)``

Message Body (Plain Text):

.. code-block:: text

   Hello (@ENROLLEE_NAME),

   You have been invited to join (@CO_NAME).

   Open this link to respond to the invitation:

   (@ENTRY_URL)

**MESSAGE 2: The approval request**

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Field
     - Value
   * - Description
     - ``Redcurrant Approval Request``
   * - Status
     - Active
   * - Context
     - Enrollment Handoff
   * - Message Format
     - Plain Text
   * - Message Subject
     - ``Please review a new member for (@CO_NAME)``

Message Body (Plain Text):

.. code-block:: text

   (@ENROLLEE_NAME) is waiting for approval to join (@CO_NAME).

   Open this link to review the request:

   (@ENTRY_URL)

**MESSAGE 3: The welcome**

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Field
     - Value
   * - Description
     - ``Redcurrant Welcome``
   * - Status
     - Active
   * - Context
     - **Enrollment Finalization** (different from the other two)
   * - Message Format
     - Plain Text
   * - Message Subject
     - ``Welcome to (@CO_NAME)``

Message Body (Plain Text):

.. code-block:: text

   Hello (@ENROLLEE_NAME),

   Your enrollment in (@CO_NAME) is complete.

   Log in here:

   https://localhost:8443/registry/

.. figure:: /comanage-files/registry_v5.2/configuration/Add_New_Message_Template.png
   :alt: The Redcurrant Welcome message template: Status is Active, Context is Enrollment Finalization, Message Format is Plain Text, and Message Subject is Welcome to (@CO_NAME)
   :width: 100%

   The third message after it's saved. The message itself is farther down the
   form.

.. dropdown:: What are the parts in parentheses?
   :icon: info

   They're **substitutions**. Registry replaces them when it sends the
   message:

   - ``(@CO_NAME)`` is the name of the CO.
   - ``(@ENROLLEE_NAME)`` is the person who's joining.
   - ``(@ENTRY_URL)`` is the link that opens the next step.

   Each Context has its own set of substitutions. For example, the welcome
   message has no next step, so ``(@ENTRY_URL)`` doesn't work there. Its link is
   an ordinary address instead: the kit's. In your own deployment, use the
   address of your Registry.

.. dropdown:: Why does the Context matter?
   :icon: info

   It says what kind of message this is, and so where you can use it. An
   **Enrollment Handoff** message goes to the person whose turn is next. An
   **Enrollment Finalization** message goes to the enrollee when everything is
   done.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`personalization-message-templates`

.. _gs-invite-step-create:

4. Create the flow
~~~~~~~~~~~~~~~~~~

.. dropdown:: Is there already an Invite a Member flow in your list?
   :icon: question

   You'll have one if you did the workshop slides in this CO. Use it instead
   of adding another, and check its settings against steps 4 and 5.

Open **People > Enrollment Flows** and select **Add a New Enrollment Flow**.
Fill in the form, leave the other fields as they are, and save.

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Name
     - ``Invite a Member``
   * - Status
     - Active
   * - Petitioner Authorization
     - CO Administrator
   * - Collect Enrollee Email
     - **Ticked**
   * - Finalization Message Template
     - Redcurrant Welcome

.. important::

   **Tick Collect Enrollee Email.** It's off at first. Registry uses this
   address to send Jordan the invitation and the welcome message.

.. figure:: /comanage-files/registry_v5.2/enrollment/Configure_Enrollment_Flow.png
   :alt: The Properties tab of the Invite a Member enrollment flow: Name, Description, Status Active, Petitioner Authorization CO Administrator, Collect Enrollee Email ticked, with the START button at the upper right
   :width: 100%

   The flow after it's saved. **Enrollment Flow Steps** is now a tab, and it's
   where you go next.

.. dropdown:: Why these settings?
   :icon: info

   - **Name** is what administrators see when they choose a flow to start. It's
     also the heading that Jordan sees on each page.
   - **Status: Active** means that the flow can be used.
   - **Petitioner Authorization** is who can start it. Here, that's anyone in
     ``CO:admins``, such as Ruth.
   - **Finalization Message Template** is the email Jordan gets when the
     enrollment is complete.

.. _gs-invite-step-steps:

5. Add the steps
~~~~~~~~~~~~~~~~

Each step has two parts: the step's own form, and then a form for its plugin,
which does the work.

On the flow's **Enrollment Flow Steps** tab, select **Add a New Enrollment Flow
Step**. Fill in Part 1 and save, and the dialog moves to its **Configure
Plugin** tab. Fill in Part 2 there and save, then close the dialog with the
**X**.

Do this for each of the four steps. Leave **Status** set to Active, and leave
any field that isn't listed as it is.

**Step 1 of the flow: Ruth enters Jordan's details**

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 1: The step
     - Value
   * - Description
     - ``Enter invitee details``
   * - Plugin
     - ``CoreEnroller.BasicAttributeCollectors``
   * - Order
     - ``1``
   * - Actor Type
     - Petitioner

*Reminder: save, and the dialog moves to the Configure Plugin tab for Part 2.*

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 2: The plugin
     - Value
   * - Name Type
     - Official
   * - Email Address Type
     - Official
   * - Affiliation Type
     - Member
   * - COU
     - Faculty/Staff

*Reminder: save, and then close the dialog with the X.*

**Step 2 of the flow: Jordan accepts the invitation**

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 1: The step
     - Value
   * - Description
     - ``Accept invitation``
   * - Plugin
     - ``CoreEnroller.InvitationAccepters``
   * - Order
     - ``2``
   * - Actor Type
     - Enrollee
   * - Handoff Message Template
     - Redcurrant Invitation

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 2: The plugin
     - Value
   * - Invitation Validity
     - ``0``
   * - Welcome Message
     - ``Welcome! Please respond to your invitation to continue.``

.. important::

   **Set Invitation Validity to 0,** so that the invitation doesn't expire.
   In 5.2.0 the label says minutes, but Registry counts in seconds, so the
   value it starts with, 1440, runs out after 24 minutes instead of a day.

**Step 3 of the flow: Jordan adds their pronouns**

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 1: The step
     - Value
   * - Description
     - ``Tell us about yourself``
   * - Plugin
     - ``CoreEnroller.AttributeCollectors``
   * - Order
     - ``3``
   * - Actor Type
     - Enrollee

Part 2 is different for this step, because you choose what to ask for:

#. In the dialog, select the **Enrollment Attributes** tab.
#. Select **Add Attribute**, then **Pronoun Preference**.
#. Fill in the form and save. Leave the other fields as they are.

.. figure:: /comanage-files/registry_v5.2/people/Enroll_set_attributes.png
   :alt: The Enrollment Flow Step dialog with three tabs: Properties, Configure Plugin and Enrollment Attributes. Configure Plugin is open, with an Enrollment Attributes link at the upper right
   :width: 100%

   The **Enrollment Attributes** tab. The small link at the upper right goes to
   the same place.

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 2: The attribute
     - Value
   * - Display Label
     - ``What are your preferred pronouns?``
   * - Status
     - Active
   * - Order
     - ``1``
   * - Required
     - Ticked
   * - Attribute Attaches To
     - Person (the only choice)
   * - Pronoun Preference Type
     - Default (the only choice)

.. figure:: /comanage-files/registry_v5.2/people/Enroll_define_enroll_attributes.png
   :alt: The Enrollment Attributes tab with one attribute, What are your preferred pronouns?, which is required, and an Add Attribute link at the upper right
   :width: 100%

   The attribute you added. Jordan will see its label as a question.

The attribute's form closes by itself when you save. If the step's dialog is
still open, close it with the **X**.

**Step 4 of the flow: Ruth approves**

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Part 1: The step
     - Value
   * - Description
     - ``Approve new member``
   * - Plugin
     - ``CoreEnroller.ApprovalCollectors``
   * - Order
     - ``4``
   * - Actor Type
     - Approver
   * - Handoff Message Template
     - Redcurrant Approval Request

There's nothing to change on the **Configure Plugin** tab this time. But before
you close the dialog, say who can approve:

#. Select the dialog's **Properties** tab. It now has an **Approver Group**
   field.
#. Set **Approver Group** to ``CO:admins``, and save again.
#. Close the dialog with the **X**.

.. important::

   **Don't skip the Approver Group.** In 5.2.0 the field appears only after the
   step has been saved once. Without it, Registry asks a group of approvers
   that has no one in it.

Your flow now has four steps:

.. figure:: /comanage-files/registry_v5.2/enrollment/Enrollment_Flow_Steps.png
   :alt: The Enrollment Flow Steps tab of Invite a Member: Enter invitee details (Petitioner), Accept invitation (Enrollee), Tell us about yourself (Enrollee) and Approve new member (Approver), with their plugins
   :width: 100%

   The finished flow: four steps, three actors.

.. dropdown:: Why these settings?
   :icon: info

   - **COU** and **Affiliation Type**, in the first step, give Jordan a role in
     Faculty/Staff when the enrollment finishes.
   - **Handoff Message Template** is the email that starts the step. Registry
     sends it to the step's actor, to tell them that it's their turn and what
     to do next. So the invitation belongs to step 2, and the approval request
     belongs to step 4.
   - **Step 3 has no Handoff Message Template,** because Jordan does step 2 as
     well. There's no one new to tell.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`lifecycle-enrollment-flows`

.. _gs-invite-step-run:

6. Run it
~~~~~~~~~

Now try it, first as Ruth and then as Jordan. Use a separate browser or private
window for each of them. All of the emails arrive in the kit's mailbox,
http://localhost:8025/.

.. important::

   **Open each email's link in the right person's browser.** Copy the link and
   paste it there. If you select it, it opens in whichever browser you're
   reading the mail in.

**Ruth invites Jordan**

#. In Ruth's browser, go to https://localhost:8443/registry/ and log in as
   ``ruth.spence``, with no password.
#. Open **People > Enrollment Flows**. Select the gear beside **Invite a
   Member**, then **Start**.
#. In **Enrollee Email**, enter ``jordan.invitee@redcurrant.example``, and save.
#. Enter the name ``Jordan`` ``Invitee`` and the same email address, and
   continue.

Ruth's part is done for now. Under **People > Petitions**, there's a new
petition for Jordan, with a status of **Pending Acceptance**.

.. dropdown:: Why does Ruth enter the email address twice?
   :icon: question

   They're used for different things. The first one is where Registry sends
   this enrollment's messages. The second one goes on Jordan's person record.
   They're often the same, but they don't have to be: you could send the
   invitation to a personal address, and record a university one.

   Accepting the invitation doesn't verify the address on the record, so it
   shows there as **Unverified**. To have people verify it as part of the flow,
   add an Email Verifier step.

**Jordan accepts**

#. In the mailbox, open "You are invited to join Redcurrant University" and
   copy its link.
#. Paste it into Jordan's browser. Jordan isn't asked to log in.
#. Select **Accept**, and continue.
#. Enter Jordan's pronouns, and continue.

.. figure:: /comanage-files/registry_v5.2/enrollment/Accept_Invitation.png
   :alt: The page an invitee sees in Redcurrant University: the heading Invite a Member, then Accept invitation, the welcome message, and a choice to Accept or Decline
   :width: 100%

   What Jordan sees after opening the link.

Jordan's part is done too, and now it's Ruth's turn again.

.. dropdown:: Can you change what Jordan sees?
   :icon: question

   Yes, most of it:

   - **The large heading** is the flow's **Name**, and the smaller one is the
     step's **Description**. For your own flow, choose names that make sense to
     the people you invite, such as "Join Redcurrant University".
   - **The message under them** is the **Welcome Message** on the invitation
     step.
   - **The page at the end,** "Enrollment Flow Handoff", is a Mostly Static Page
     called ``default-handoff``. You can edit it. You can also send people
     somewhere else, with **Redirect on Handoff** on the next step. See
     :ref:`personalization-mostly-static-pages`.

**Ruth approves**

#. In the mailbox, open "Please review a new member for Redcurrant University"
   and copy its link.
#. Paste it into Ruth's browser.
#. Scroll down to see what Ruth and Jordan entered. At the bottom, select
   **Approved**.
#. If you like, add a comment, such as ``Starts next month, confirmed with
   HR.`` It's kept with the petition.
#. Continue. The page says **Enrollment Complete**.

.. figure:: /comanage-files/registry_v5.2/enrollment/Approve_enrollment.png
   :alt: The top of the page an approver sees: the heading Invite a Member, then Approve new member, a status of Pending Approval, and the petition's information, with Ruth Spence as the petitioner
   :width: 100%

   The top of the approval page. In 5.2.0, **Enrollee Name** says "New
   Enrollee" here. Jordan's name is farther down.

.. dropdown:: Do you want approvers to explain their decision?
   :icon: question

   You can make the comment required. On the approval step's **Configure
   Plugin** tab, tick **Require Comment**.

.. dropdown:: Does a red bar say "Petition N is not in Finalizing status"?
   :icon: question

   You can ignore it. In 5.2.0 it appears every time an enrollment finishes,
   and the enrollment did work. This page has no menus, so use your browser's
   Back button, or go to https://localhost:8443/registry/ again.

**Jordan logs in**

#. In the mailbox, open "Welcome to Redcurrant University".
#. In Jordan's browser, go to https://localhost:8443/registry/ and log in as
   ``jordan.invitee``, with no password.

Jordan lands in Redcurrant University. There isn't much to see: Jordan isn't an
administrator, and in 5.2.0 people can't open their own person record.

.. dropdown:: Where did Jordan's username come from?
   :icon: question

   From the Username assignment you added in :ref:`gs-identifier-assignment`.
   Identifier Assignments run by themselves when an enrollment finishes, so
   Jordan also has an RU Number and an RU ID.

   The welcome message doesn't include the username, because there isn't a
   substitution for it in 5.2.0. Outside the kit, you'd need another way to
   tell Jordan, or a flow where people bring a login they already have.

.. dropdown:: What happens when Jordan appears in the HR file?
   :icon: question

   You'd need to plan for it. The pipeline from :ref:`gs-source-hr-file`
   matches HR records to people by UID, and Jordan's person record doesn't have
   one. The sync wouldn't recognize Jordan, and would create a second person
   record.

   One way to avoid that is to add the UID that HR assigns to Jordan's record
   before the sync. Another is to match on something that both records have,
   such as an email address. See :ref:`ec-pipelines`.

Check your work
---------------

Look at Jordan's person record as Ruth, or as the administrator.

- **People > My Population** lists Jordan Invitee.
- The **Properties** tab shows Jordan's pronouns and email address. Its
  **Identifiers** card shows an RU Number, an RU ID that matches it, and a
  Network identifier, ``jordan.invitee``, flagged for login.
- The **Person Roles** tab shows one role: Faculty/Staff, with a status of
  Active.
- The **Groups** tab shows that Jordan is in the members groups for Redcurrant
  University and for Faculty/Staff. No one had to add them.

.. figure:: /comanage-files/registry_v5.2/people/New_enrollee_properties.png
   :alt: The Properties tab of Jordan Invitee's person record: a name, an unverified email address, an RU ID, an RU Number, a Network identifier flagged for login, and pronouns
   :width: 100%

   Jordan's Properties tab. Your numbers may be different.

.. figure:: /comanage-files/registry_v5.2/people/New_enrollee_person_roles.png
   :alt: The Person Roles tab of Jordan Invitee's person record, with one role: Faculty/Staff, with an affiliation of Member and a status of Active
   :width: 100%

   Jordan's role came from the first step of the flow.

.. figure:: /comanage-files/registry_v5.2/people/New_enrollee_groups.png
   :alt: The Groups tab of Jordan Invitee's person record, listing CO:members:active, CO:members:all, CO:COU:Faculty/Staff:members:active and CO:COU:Faculty/Staff:members:all
   :width: 100%

   Jordan's groups. Any system that uses these groups now knows about Jordan.

- **People > Petitions** shows Jordan's petition with a status of Finalized.
  Open it to see its history.
- The mailbox has three messages: an invitation, an approval request and a
  welcome.

Troubleshoot
------------

.. dropdown:: Starting the flow ends in "too many redirects"

   You're probably still signed in as ``admin``, who isn't a person in
   Redcurrant University. Log in as ``ruth.spence`` and start it again.

.. dropdown:: Ruth can't see Enrollment Flows, or can't start this one

   Check that Ruth is listed on the **Group Members** tab of ``CO:admins``.
   Then log out, and log in as her again.

.. dropdown:: Jordan sees "An Internal Error Has Occurred" after adding pronouns

   Someone in the Approver Group doesn't have a verified email address, so
   Registry couldn't send the approval request. Jordan's answers are saved.

   As the administrator, verify Ruth's address (step 2). Then, as Ruth, open
   **People > Petitions**, select the gear beside Jordan's petition, then
   **Resume**, and continue with the approval step.

.. dropdown:: A link ends on "The requested address … was not found on this server"

   The link was probably opened in a browser that's logged in as someone else.
   The message doesn't say so, but it's a permission problem. Paste the link
   into the right person's browser.

   If that doesn't work, open the petition under **People > Petitions**, select
   **Terminate**, and have Ruth invite Jordan again.

.. dropdown:: The invitation has expired

   On the plugin's form for **Accept invitation**, set **Invitation Validity**
   to ``0``. Then open the same link again.

.. dropdown:: No approval request arrives

   Open the **Approve new member** step. Check that **Approver Group** is
   ``CO:admins`` and that **Handoff Message Template** is Redcurrant Approval
   Request.

.. dropdown:: No welcome message arrives

   Open the flow's **Properties** tab. Check that **Collect Enrollee Email** is
   ticked, and that **Finalization Message Template** is Redcurrant Welcome.

.. dropdown:: An email shows something like (@SUBJECT_NAME) instead of a value

   That substitution isn't available for the message's Context, so Registry
   left it as it was. Check the spelling, or take it out of the template. For
   example, ``(@SUBJECT_NAME)`` doesn't work in the welcome message, but
   ``(@ENROLLEE_NAME)`` does. :ref:`personalization-message-templates` lists the
   substitutions.

.. dropdown:: A message template isn't in the list

   Check its **Context**. The invitation and the approval request are
   Enrollment Handoff. The welcome is Enrollment Finalization.

.. dropdown:: Jordan can log in, but doesn't land in Redcurrant University

   When it works, the upper left corner says "Redcurrant University". If it
   doesn't, Registry didn't recognize the username.

   Look at the **Identifiers** card on Jordan's **Properties** tab. If the
   Network identifier is there without **Login**, see *Troubleshoot* in
   :ref:`gs-identifier-assignment`. If the username isn't ``jordan.invitee``,
   log in with the one that's shown.

.. dropdown:: Opening the invitation link again gives an error

   That's expected. Jordan's petition is complete, so there's nothing left to
   accept.

What you learned
----------------

- An Enrollment Flow is a list of steps. Each one is done by the petitioner,
  the enrollee or an approver.
- When the next step belongs to someone else, Registry emails them a link. You
  write that email as a Message Template.
- A petition holds the information and the history of one enrollment. The
  person record is created only when the enrollment finishes.
- A new person gets what you've already set up. Identifier Assignments give them
  an ID and a username, and their role puts them in the right groups.

Where to go next
----------------

- Next: :ref:`gs-module-6`, where changes in Registry reach other systems
- Try on your own: start another invitation, but don't accept it. Open
  **People > Petitions**, select the gear beside the new petition, then
  **Resume**, to see which step it's waiting for.
