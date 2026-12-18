import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import db from '../db'

// 1. Contacts component
function Contacts() {

  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')

  // 2. Retrieve contacts in alphabetical order
  useEffect(() => {
    const q = query(
      collection(db, 'contacts'),
      orderBy('lastName')
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = []

      snapshot.forEach((doc) => {
        data.push({
          id: doc.id,
          firstName: doc.data().firstName,
          lastName: doc.data().lastName,
          email: doc.data().email
        })
      })

      setContacts(data)
    })

    return unsubscribe
  }, [])

  // 3. Filter contacts by first or last name
  const filteredContacts = contacts.filter((contact) => {
    const fullName = contact.firstName + ' ' + contact.lastName

    return fullName.toLowerCase().includes(search.toLowerCase().trim())
  })

  // 4. Display contacts
  return (
    <section>

      <div className="page-heading">
        <p className="eyebrow">01 / YOUR NETWORK</p>
        <h1>Contacts.</h1>
        <p className="subtitle">
          Keep your people in one place.
        </p>
      </div>

      {/* 5. Search and new contact button */}
      <div className="toolbar">
        <input
          type="search"
          className="search-input"
          placeholder="Search by name..."
          aria-label="Search contacts by name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Link to="/contacts/new" className="button">
          + New contact
        </Link>
      </div>

      <div className="list-heading">
        <span>{filteredContacts.length} CONTACTS</span>
        <span>LAST NAME · A–Z</span>
      </div>

      {/* 6. Display matching contacts */}
      {filteredContacts.length === 0 && (
        <p className="message">No contacts found.</p>
      )}

      <div className="contact-list">
        {filteredContacts.map((contact, index) => (
          <div key={contact.id}>

            {(index === 0 ||
              contact.lastName.charAt(0).toUpperCase() !==
              filteredContacts[index - 1].lastName.charAt(0).toUpperCase()) && (
              <p className="alphabet">
                {contact.lastName.charAt(0).toUpperCase()}
              </p>
            )}

            <Link
              to={'/contacts/' + contact.id}
              className="contact-card"
            >
              <div className="avatar">
                {contact.firstName.charAt(0)}
                {contact.lastName.charAt(0)}
              </div>

              <div className="contact-text">
                <h2>
                  {contact.firstName} {contact.lastName}
                </h2>
                <p>{contact.email}</p>
              </div>

              <span className="arrow">→</span>
            </Link>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Contacts