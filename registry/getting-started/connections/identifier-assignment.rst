.. Lesson 4, for Registry 5.2.0. Laura walked through it on the workshop kit,
   Dec 31, 2026 and Jan 1, 2027. Adapts the v4 workbook's "Create a CO Unique
   Identifier" (MESS Number, MESS ID, UID) for Redcurrant University.
   The username Format ends with [1:.(#)] so that a second person with the same
   name gets a username too. The workshop deck's (g).(f) doesn't do that.
   The RU Number uses (#:4), not v4's (#) starting at 1000, because of a 5.2.0
   bug: the Minimum Collision Value is used only for the first number, and the
   next one is 1.

.. _gs-identifier-assignment:

Give Everyone a Unique ID and a Username
========================================

.. sidebar:: On this page

   .. contents::
      :local:
      :depth: 1

**Module:** 4, Identifiers and Authenticators · **Learning paths:** Enterprise
(Redcurrant University; any CO with people in it works) ·
**Features section:** :ref:`ec-identifier-assignment` · **Registry:** v5.2.0

The scenario
------------

Rachel Payne works at Redcurrant University. Over the years her name might
change, and so might her email address. She might move from a job in the HR
file to a role that comes from somewhere else. Through all of that, the
university's services need to know that she's still the same person.

Redcurrant solves this by giving everyone an ID of its own, such as
``RU0001``. No one else at Redcurrant has the same one, and it isn't based on
anything about the person, so it never needs to change. Everyone also gets a
username, such as ``rachel.payne``, because that's easier to remember when
they log in.

In this lesson you set up **Identifier Assignments** that create both
automatically.

What you'll learn
-----------------

- Why each person record needs an ID that doesn't change, and how that's
  different from a username. See :ref:`ec-identifier-assignment`.
- How to add your own identifier types. See :ref:`extend-types`.
- How to build an identifier from a number, from another identifier, and from
  a person's name.
- How to make sure that two people with the same name each get their own
  username.

Ingredients
-----------

- Completed: :ref:`gs-module-2`, so that Rachel Payne (or another person) is
  in your CO. If you skipped Module 2, add a person by hand under
  **People > My Population > Add a New Person**.
- The workshop kit running, and you signed in as the administrator (see
  :ref:`gs-before-you-begin`)
- No plugins to activate (the Format Assigner is core)

Steps at a glance
-----------------

Select a card to jump to that step.

.. grid:: 1 2 3 3
   :gutter: 3

   .. grid-item-card:: 1. Prepare
      :link: gs-ia-step-how
      :link-type: ref

      Meet three identifiers, and what each one is for.

   .. grid-item-card:: 2. Add two types
      :link: gs-ia-step-types
      :link-type: ref

      Create identifier types for Redcurrant.

   .. grid-item-card:: 3. RU Number
      :link: gs-ia-step-number
      :link-type: ref

      Give each person the next number.

   .. grid-item-card:: 4. RU ID
      :link: gs-ia-step-id
      :link-type: ref

      Build the ID from the number.

   .. grid-item-card:: 5. Username
      :link: gs-ia-step-username
      :link-type: ref

      Build a username from the person's name.

   .. grid-item-card:: 6. See it work
      :link: gs-ia-step-see
      :link-type: ref

      Assign them by hand, automatically, and to two people with one name.

Then :ref:`check your work <getting-started/connections/identifier-assignment:Check your work>`.

Step details
------------

Each step shows what to do. Select a heading marked ▸ to see why, or what to
do if something looks different.

.. _gs-ia-step-how:

1. Prepare: Three identifiers, and what each one is for
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An **Identifier Assignment** is a rule: "give each person an identifier of
this type, built this way." You'll add three:

.. list-table::
   :header-rows: 1
   :widths: 20 20 60

   * - Identifier
     - Example
     - What it's for
   * - **RU Number**
     - ``0001``
     - A number that no one else has. It's the raw material for the RU ID.
   * - **RU ID**
     - ``RU0001``
     - The ID for one person, and only that person, at Redcurrant University.
       It ties together everything about them, in Registry and in the
       services connected to it, and it never changes.
   * - **Username**
     - ``rachel.payne``
     - What the person types to log in. It's built from their name.

The RU ID is **unique** and **scoped to this CO**. No two people in Redcurrant
University can have the same one, and it means something only within
Redcurrant. Another CO, such as Guests, would have an ID of its own.

.. dropdown:: Why not use an ID that the person already has?
   :icon: question

   People often arrive with identifiers from other systems, such as the UID
   in the HR file. Those belong to the systems they come from. One person can
   have several, and any of them can change when the person's name, job or
   institution does.

   If your services rely on your own ID instead, those changes don't matter.
   You update the person record, and the ID stays the same.

.. dropdown:: When does an assignment run?
   :icon: info

   - automatically, when someone's enrollment finishes
   - automatically, when a pipeline creates or updates a person record
   - when an administrator asks for it

   It only gives an identifier to people who don't already have one of that
   type.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`ec-identifier-assignment`

.. _gs-ia-step-types:

2. Add two identifier types
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every identifier has a type. Registry comes with common ones, such as ORCiD
and Network. The RU Number and RU ID belong to Redcurrant, so you'll add types
for them.

In your CO, open **Configuration > Types** and select **Add a New Type**. Fill
in the form and save. Do this twice, once for each column:

.. list-table::
   :header-rows: 1
   :widths: 30 35 35

   * - Field
     - First type
     - Second type
   * - Attribute
     - ``Identifiers.type``
     - ``Identifiers.type``
   * - Display Name
     - ``RU Number``
     - ``RU ID``
   * - Database Value
     - ``runumber``
     - ``ruid``
   * - Status
     - Active
     - Active

.. figure:: /comanage-files/registry_v5.2/configuration/Add_New_Type.png
   :alt: The RU Number type in Redcurrant University: Attribute is Identifiers.type, Display Name is RU Number, Database Value is runumber, and Status is Active
   :width: 100%

   The RU Number type after it's saved. The form for a new type has the same
   fields.

.. important::

   **Type the Database Values exactly as shown.** You'll use ``runumber`` to
   build the RU ID in step 4.

.. dropdown:: Why these settings?
   :icon: info

   - **Attribute** says what the type is for. Here, it's for identifiers.
   - **Display Name** is what people see in Registry.
   - **Database Value** is what Registry stores, and what other systems
     receive. It can have letters, numbers, dots and dashes, but no spaces.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`extend-types`

.. _gs-ia-step-number:

3. Assign the RU Number
~~~~~~~~~~~~~~~~~~~~~~~

Each assignment has two parts: its properties, and then the format that says
how to build the identifier.

Open **Configuration > Identifier Assignments** and select **Add a New
Identifier Assignment**.

**Part 1: Properties** (then save)

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Description
     - ``RU Number``
   * - Status
     - Active
   * - Plugin
     - ``CoreAssigner.FormatAssigners``
   * - Context
     - Person
   * - Identifier Type
     - RU Number
   * - Login
     - Not ticked (appears after you choose the Identifier Type)
   * - Order
     - ``1``

.. figure:: /comanage-files/registry_v5.2/configuration/Add_New_Identifier_Assignment.png
   :alt: The Properties tab of the RU Number identifier assignment: Status is Active, Plugin is CoreAssigner.FormatAssigners, Context is Person, Identifier Type is RU Number, and Login is not ticked
   :width: 100%

   The RU Number properties after they're saved. **Order** is farther down the
   form.

**Part 2: Format** (then save)

Saving opens the Format Assigner's own form. Leave the other fields as they
are.

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Format
     - ``(#:4)``
   * - Collision Mode
     - Sequential
   * - Permitted Characters
     - AlphaNumeric Only

.. dropdown:: Why these settings?
   :icon: info

   - **Plugin:** ``CoreAssigner.FormatAssigners`` builds an identifier from a
     pattern.
   - **Context: Person** gives the identifier to people, not to groups.
   - **Login** stays off, because no one logs in with their RU Number.
   - **Order** matters here. The RU ID is built from the RU Number, so the
     number has to come first.
   - **Format:** ``(#)`` is a number that no one else has, and ``:4`` makes it
     four digits long: ``0001``, ``0002`` and so on.
   - **Collision Mode: Sequential** counts up. **Random** would pick numbers
     instead.

.. _gs-ia-step-id:

4. Build the RU ID from the RU Number
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Now add a second Identifier Assignment. This one doesn't need a number of its
own. It takes the RU Number and puts ``RU`` in front.

**Part 1: Properties** (then save)

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Description
     - ``RU ID``
   * - Status
     - Active
   * - Plugin
     - ``CoreAssigner.FormatAssigners``
   * - Context
     - Person
   * - Identifier Type
     - RU ID
   * - Login
     - Not ticked
   * - Order
     - ``2``

**Part 2: Format** (then save)

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Format
     - ``RU(I/runumber)``
   * - Collision Mode
     - Sequential
   * - Permitted Characters
     - AlphaNumeric Only

.. dropdown:: How does this format work?
   :icon: info

   ``(I/runumber)`` means "this person's identifier of type ``runumber``". It
   uses the type's Database Value, not its Display Name. Anything outside the
   parentheses, like ``RU``, is copied as it is.

   You can build on any identifier this way. For example,
   ``(I/ruid)@redcurrant.example`` would make an email address from the RU ID.

.. dropdown:: Why not just use ``RU(#:4)`` in one step?
   :icon: question

   You could, and you'd get the same RU ID. Keeping the number on its own is
   useful when one of your systems accepts only numbers. It also shows how to
   build one identifier from another.

.. _gs-ia-step-username:

5. Add a username
~~~~~~~~~~~~~~~~~

The third assignment builds a username from the person's name. Two people can
have the same name, so this format also says what to do when a username is
already taken.

.. dropdown:: Is there already a Username assignment in your list?
   :icon: question

   You'll have one if you did the workshop slides in this CO. Edit that one
   instead of adding another:

   #. Select **Username** to open it. Set its **Order** to ``3``, check the
      other properties against Part 1, and save.
   #. Back in the list, select the gear beside Username, then **Configure
      Plugin**. Change the **Format** to match Part 2, and save.

   People who already have a username keep it.

**Part 1: Properties** (then save)

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Description
     - ``Username``
   * - Status
     - Active
   * - Plugin
     - ``CoreAssigner.FormatAssigners``
   * - Context
     - Person
   * - Identifier Type
     - Network
   * - Login
     - **Ticked**
   * - Order
     - ``3``

.. important::

   **Tick Login this time.** Without it, the username exists but can't be used
   to log in.

**Part 2: Format** (then save)

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Field
     - Value
   * - Format
     - ``(g).(f)[1:.(#)]``
   * - Collision Mode
     - Sequential
   * - Permitted Characters
     - AlphaNumeric and Dot, Dash, Underscore

.. figure:: /comanage-files/registry_v5.2/configuration/Format_Assigner_Username.png
   :alt: The Configure Plugin tab of the Username identifier assignment: Format is (g).(f)[1:.(#)], Collision Mode is Sequential, Permitted Characters is AlphaNumeric and Dot, Dash, Underscore, and Minimum Length and Minimum Collision Value are blank
   :width: 100%

   The username's format. Leave **Minimum Length** and **Minimum Collision
   Value** blank.

With these settings, the first Rachel Payne gets ``rachel.payne``, and a second
Rachel Payne gets ``rachel.payne.1``.

.. important::

   **Type the whole format, including the part in square brackets.** Without
   it, Registry has no way to make a second username different. The second
   person with the same name wouldn't get a username at all.

.. dropdown:: How to read the format
   :icon: info

   .. list-table::
      :header-rows: 1
      :widths: 25 75

      * - Part
        - What it does
      * - ``(g)``
        - The given name, in lowercase
      * - ``.``
        - A dot, copied as it is. It separates the given name from the family
          name in the username.
      * - ``(f)``
        - The family name, in lowercase
      * - ``[1:.(#)]``
        - Used only if the username so far is already taken: adds a dot and
          a number

   ``(G)`` and ``(F)`` keep the capitals. Usernames are case-sensitive when
   people log in, so lowercase is the safest choice for something people
   type.

.. dropdown:: Why these settings?
   :icon: info

   - **Identifier Type: Network** is a type that comes with Registry, for the
     username someone uses on your network. The UID type is already used for
     the usernames that come from the HR file.
   - **Permitted Characters** leaves out any character in a person's name
     that isn't in this set, such as a space or an apostrophe.

.. admonition:: Learn more
   :class: seealso

   In the user guide:

   - :ref:`ec-identifier-assignment` (see the Constraints and Uniqueness
     section)

   In the Technical Manual:

   - `Format Identifier Assignment Plugin <https://spaces.at.internet2.edu/spaces/COmanage/pages/269746383/Format+Identifier+Assignment+Plugin>`_
     (everything a format can include, with examples)

.. _gs-ia-step-see:

6. See it work
~~~~~~~~~~~~~~

The assignments are on as soon as they're Active. From now on, Registry runs
them by itself whenever an enrollment finishes or a pipeline runs. They don't
go back and change the people who are already there, like Rachel, so you'll ask
Registry to run them for her.

**Assign Rachel's identifiers by hand**

#. Find Rachel: type ``Payne`` in the search box at the top, or open
   **People > My Population**.
#. On her person record, stay on the **Properties** tab. Select the gear on the
   right, on the same line as **Edit Rachel Payne**.
#. Select **Assign Identifiers**, and confirm.

.. figure:: /comanage-files/registry_v5.2/people/Assign_Identifiers.png
   :alt: The gear menu open on Rachel Payne's person record, on the Properties tab beside Edit Rachel Payne, with an arrow pointing to Assign Identifiers
   :width: 100%

   Assign Identifiers is in the gear menu on the Properties tab.

A message lists the identifiers that were assigned. To see them, scroll down
the **Properties** tab to the **Identifiers** card. It now includes these
three:

.. list-table::
   :header-rows: 1
   :widths: 30 35 35

   * - Type
     - Identifier
     - Login
   * - RU Number
     - ``0001``
     - No
   * - RU ID
     - ``RU0001``
     - No
   * - Network
     - ``rachel.payne``
     - Yes

.. figure:: /comanage-files/registry_v5.2/people/Identifiers_Rachel_Payne.png
   :alt: The Properties tab of Rachel Payne's person record. The Identifiers card lists rachel.payne (UID, Login) and a Source Key from the HR file, then RU0001 (RU ID), 0001 (RU Number), and rachel.payne (Network, Login)
   :width: 100%

   Rachel's three new identifiers are at the bottom of the card. They have no
   Source, because Registry made them.

.. dropdown:: Didn't Rachel already have a username?
   :icon: question

   Yes. She has ``rachel.payne`` from the HR file, but its type is **UID**.
   An assignment looks only at its own type, which here is **Network**, so
   Registry gave her one of those too.

**Watch it happen automatically**

Assignments also run whenever a pipeline does. Sync someone from the HR file,
and the pipeline does the rest:

#. Open **Connections > External Identity Sources**, and open the **HR File**
   source.
#. On the **Search Source** tab, search for ``Montoya``, and view Vera
   Montoya's record.
#. Select **Sync Record to CO**.
#. Open Vera's person record. On the **Properties** tab, the **Identifiers**
   card has her RU Number, RU ID and username. You didn't have to ask for them.

The same thing happens when a new person's enrollment finishes, as you'll see
in :ref:`gs-module-5`.

**See what happens when two people have the same name**

#. Open **People > My Population** and select **Add a New Person**. Add another
   ``Rachel`` ``Payne``, and save.
#. On the new person record, select the **Properties** tab if you aren't
   already there, and look at the **Identifiers** card. She has none of the
   three yet.
#. Still on the **Properties** tab, open the gear menu, select **Assign
   Identifiers**, and confirm.

The second Rachel gets the next RU Number and an RU ID to match. Her username
is ``rachel.payne.1``, because the first Rachel already has ``rachel.payne``.

.. dropdown:: Why didn't the second Rachel get her identifiers automatically?
   :icon: question

   Because you added her by hand. Assignments run by themselves only when an
   enrollment finishes or a pipeline runs, and she came in through neither.
   When you add someone by hand, select **Assign Identifiers** yourself.

.. dropdown:: What about everyone else who's already in Registry?
   :icon: question

   **Assign Identifiers for All**, on the Identifier Assignments page, adds
   jobs to do everyone at once. The jobs start the next time queued jobs are
   run. You don't need to do this for the lessons that follow.

Check your work
---------------

- **Configuration > Types** lists RU Number and RU ID.
- **Configuration > Identifier Assignments** lists RU Number, RU ID and
  Username, in that order, all Active.
- On Rachel's **Properties** tab, the **Identifiers** card shows an RU ID that
  is ``RU`` followed by her RU Number.
- Rachel's Network identifier is flagged for login. Her RU Number and RU ID
  aren't.
- The two Rachel Paynes have different RU IDs and different usernames.
- From the gear menu on either Rachel's **Properties** tab, select **Assign
  Identifiers** again. Registry says that her identifiers are already assigned,
  and doesn't add any more.

Troubleshoot
------------

.. dropdown:: "No identifier of type "runumber" found"

   Registry tried to build the RU ID before the person had an RU Number. Check
   that the RU Number assignment is Active and has a lower Order than the RU
   ID.

.. dropdown:: The RU ID format doesn't recognize the RU Number

   The format uses the type's Database Value. In **Configuration > Types**,
   check that the RU Number type's Database Value is ``runumber``, with no
   spaces or capitals.

.. dropdown:: Saving the format fails

   Collision Mode and Permitted Characters are both required, even when the
   format doesn't use a number.

.. dropdown:: No one gets an identifier

   Check that the assignment's Status is Active. Then remember that it runs
   only when an enrollment finishes, when a pipeline runs, or when you select
   **Assign Identifiers**. It doesn't run when you add a person by hand. And
   it's only for people who don't already have that
   type of identifier.

.. dropdown:: "Failed to find a unique identifier to assign"

   Someone else already has that username, and the format has no way to make a
   different one. Check that the Username format ends with ``[1:.(#)]``.

.. dropdown:: Someone has the username but can't log in with it

   Their username isn't flagged for login. There are two places to check:

   - **For that person:** on their **Properties** tab, open the Network
     identifier, tick **Login**, and save.
   - **For everyone who gets a username from now on:** tick **Login** on the
     Username assignment. This doesn't change usernames that were already
     assigned, and neither does running **Assign Identifiers** again.

What you learned
----------------

- Give everyone an ID of your own: unique to that person, scoped to your CO,
  and not based on anything that can change. Then have your services rely on
  it.
- Identifier Assignments run automatically when an enrollment finishes or a
  pipeline runs. For people you add by hand, you run them yourself.
- They run in the order you set, and only for people who don't have an
  identifier of that type yet.
- A format can use a number ``(#)``, another identifier ``(I/type)``, or parts
  of the person's name.
- Only identifiers with **Login** ticked can be used to log in.

Where to go next
----------------

- Next: :ref:`gs-module-5`, where an invited person gets these identifiers when
  their enrollment finishes
- Try on your own: add a fourth assignment that builds an email address from
  the RU ID. Leave Identifier Type empty, choose an Email Address Type instead,
  and use the Format ``(I/ruid)@redcurrant.example``.
