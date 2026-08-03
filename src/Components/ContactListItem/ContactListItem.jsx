function ContactListItem({ contact, onDeleteContact }) {
  return (
    <li className="contact-item">
      <span>
        {contact.name}: {contact.number}
      </span>

      <button
        type="button"
        onClick={() => onDeleteContact(contact.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default ContactListItem;