import { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';

import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import Filter from './components/Filter/Filter';

import './App.css';

const STORAGE_KEY = 'phonebook-contacts';

const getInitialContacts = () => {
  const savedContacts = localStorage.getItem(STORAGE_KEY);

  if (savedContacts !== null) {
    try {
      return JSON.parse(savedContacts);
    } catch {
      return [];
    }
  }

  return [];
};

function App() {
  const [contacts, setContacts] = useState(getInitialContacts);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  const addContact = ({ name, number }) => {
    const normalizedName = name.trim().toLowerCase();

    const contactExists = contacts.some(
      contact => contact.name.toLowerCase() === normalizedName
    );

    if (contactExists) {
      alert(`${name} is already in contacts.`);
      return;
    }

    const newContact = {
      id: nanoid(),
      name: name.trim(),
      number: number.trim(),
    };

    setContacts(previousContacts => [
      ...previousContacts,
      newContact,
    ]);
  };

  const deleteContact = contactId => {
    setContacts(previousContacts =>
      previousContacts.filter(contact => contact.id !== contactId)
    );
  };

  const changeFilter = event => {
    setFilter(event.target.value);
  };

  const normalizedFilter = filter.trim().toLowerCase();

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(normalizedFilter)
  );

  return (
    <div className="phonebook">
      <h1>Phonebook</h1>

      <ContactForm onAddContact={addContact} />

      <h2>Contacts</h2>

      <Filter value={filter} onChange={changeFilter} />

      <ContactList
        contacts={visibleContacts}
        onDeleteContact={deleteContact}
      />
    </div>
  );
}

export default App;