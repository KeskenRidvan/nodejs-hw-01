import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  const contacts = await readContacts();

  return contacts.length;
};

const contactCount = await countContacts();
console.log(contactCount);
