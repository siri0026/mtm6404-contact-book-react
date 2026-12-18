import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import db from '../db'

// 1. New contact component
function NewContact() {

  const navigate = useNavigate()

  // 2. Create form state
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')

  // 3. Add new contact to Firestore
  function handleSubmit(event) {
    event.preventDefault()

    addDoc(collection(db, 'contacts'), {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim()
    }).then((document) => {
      navigate('/contacts/' + document.id)
    })
  }

  // 4. Display new contact form
  return (
    <section>

      <Link to="/" className="back-link">
        ← Back to contacts
      </Link>

      <div className="page-heading">
        <p className="eyebrow">03 / NEW CONNECTION</p>
        <h1>New contact.</h1>
        <p className="subtitle">
          Make room for someone new.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        {/* 5. Form buttons */}
        <div className="actions">
          <button type="submit" className="button">
            Save contact
          </button>

          <Link to="/" className="button button-secondary">
            Cancel
          </Link>
        </div>

      </form>

    </section>
  )
}

export default NewContact