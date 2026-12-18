import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import db from '../db'

// 1. Edit contact component
function EditContact() {

  const params = useParams()
  const navigate = useNavigate()

  // 2. Create form state
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)

  // 3. Retrieve existing contact information
  useEffect(() => {
    getDoc(doc(db, 'contacts', params.id)).then((document) => {
      if (document.exists()) {
        setFirstName(document.data().firstName)
        setLastName(document.data().lastName)
        setEmail(document.data().email)
        setLoading(false)
      }
    })
  }, [params.id])

  // 4. Update contact in Firestore
  function handleSubmit(event) {
    event.preventDefault()

    updateDoc(doc(db, 'contacts', params.id), {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim()
    }).then(() => {
      navigate('/contacts/' + params.id)
    })
  }

  // 5. Wait for contact information
  if (loading) {
    return <p className="message">Loading contact...</p>
  }

  // 6. Display edit contact form
  return (
    <section>

      <Link
        to={'/contacts/' + params.id}
        className="back-link"
      >
        ← Back to contact
      </Link>

      <div className="page-heading">
        <p className="eyebrow">04 / UPDATE CONNECTION</p>
        <h1>Edit contact.</h1>
        <p className="subtitle">
          Keep the little details up to date.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            type="text"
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
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        {/* 7. Form buttons */}
        <div className="actions">
          <button type="submit" className="button">
            Save changes
          </button>

          <Link
            to={'/contacts/' + params.id}
            className="button button-secondary"
          >
            Cancel
          </Link>
        </div>

      </form>

    </section>
  )
}

export default EditContact