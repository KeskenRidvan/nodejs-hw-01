import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  await writeContacts([]);

  return [];
};

const contacts = await removeAllContacts();
console.log(contacts);
