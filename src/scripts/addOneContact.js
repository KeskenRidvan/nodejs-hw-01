import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const currentContacts = await readContacts();
  const newContact = createFakeContact();
  const updatedContacts = [...currentContacts, newContact];

  await writeContacts(updatedContacts);

  return newContact;
};

const contact = await addOneContact();
console.log(contact);
