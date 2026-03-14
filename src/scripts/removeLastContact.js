import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  const currentContacts = await readContacts();

  if (currentContacts.length === 0) {
    return [];
  }

  currentContacts.pop();
  await writeContacts(currentContacts);

  return currentContacts;
};

const contacts = await removeLastContact();
console.log(contacts);
