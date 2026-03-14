# 🚀 Project: Contact Management App (Node.js)

### 🎯 Purpose

The goal is to create an application that works with files to manage contact information. This app will allow you to create, log, add, delete, and manage contacts through various commands. 📂

Use this [project template](https://github.com/goitacademy/nodejs-hw-01-template) as the starting point for this homework. 🌟

---

### ✅ Acceptance Criteria

- A repository named `nodejs-hw-01` must be created. 🛠️
- A link to the source files on `GitHub` must be provided when submitting the homework. 🔗
- There should be no errors when the task code is executed. ❌⚠️

---

### 📝 Step-by-Step Task Completion

##### Step 1 🏗️

Get familiar with the starter files of the template project. Do not delete or rename existing variables and functions, as this may lead to errors during execution.

- The `src/db/db.json` file stores the collection of contact information. Currently, it contains an empty array, which you will fill later. 📥
- In `src/constants/contacts.js`, a constant named `PATH_DB` is defined. Initialize it to store the path to the `src/db/db.json` file. 📍
- In `package.json`, scripts are already defined to run specific files:
- `npm run get-all` - Runs code in `src/scripts/getAllContacts.js`. 📋
- `npm run generate` - Runs code in `src/scripts/generateContacts.js`. ⚙️
- `npm run add-one` - Runs code in `src/scripts/addOneContact.js`. ➕
- `npm run count` - Runs code in `src/scripts/countContacts.js`. 🔢
- `npm run remove-last` - Runs code in `src/scripts/removeLastContact.js`. 🔙
- `npm run remove-all` - Runs code in `src/scripts/removeAllContacts.js`. 🗑️

The `src/utils/createFakeContact.js` file contains the `createFakeContact` function, which generates a contact with random data. The [@faker-js/faker](https://github.com/faker-js/faker) library is used to generate realistic random names, phone numbers, emails, etc. Install it in your project with: 🔧

```bash
npm i -D @faker-js/faker
```

We are specifically interested in these methods:

- `faker.string.uuid()` for a unique ID;
- `faker.person.fullName()` for full names;
- `faker.phone.number()` for phone numbers;
- `faker.internet.email()` for email addresses;
- `faker.person.jobTitle()` for job titles.

##### Step 2 🛠️

Define a helper function named `readContacts` in `src/utils/readContacts.js`. This function should read and return the content of the `src/db/db.json` file. 📖
Define a helper function named `writeContacts` in `src/utils/writeContacts.js`. This function should write data to the `src/db/db.json` file. ✍️
Use these helper functions in the following steps.

##### Step 3 ⚙️

Define the `generateContacts` function in `src/scripts/generateContacts.js`. This function should use `createFakeContact` to generate a specified number of random contacts, add them to the array in `src/db/db.json`, and write them back to the file. 🧪
Ensure that `generateContacts` correctly appends new contacts to existing ones. (e.g., if there are 3 contacts and you call it for 5 more, the total should be 8). Check it by running `npm run generate`.

##### Step 4 ➕

Define the `addOneContact` function in `src/scripts/addOneContact.js`. This function should add exactly one random contact to the array in `src/db/db.json`. 👤
Check it by running `npm run add-one`.

##### Step 5 📋

Define the `getAllContacts` function in `src/scripts/getAllContacts.js`. This function should return the array of contacts from the `src/db/db.json` file. 🔍
Check it by running `npm run get-all`.

##### Step 6 🔢

Define the `countContacts` function in `src/scripts/countContacts.js`. This function should return the total number of contacts in the `src/db/db.json` file. 🧮
Check it by running `npm run count`.

##### Step 7 🗑️

Define the `removeAllContacts` function in `src/scripts/removeAllContacts.js`. This function should delete all contacts from the array in `src/db/db.json`. 🧹
Check it by running `npm run remove-all`.

##### Step 8 🔙

Define the `removeLastContact` function in `src/scripts/removeLastContact.js`. It should remove the last contact from the array if at least one element exists. ✨
Check it by running `npm run remove-last`.
