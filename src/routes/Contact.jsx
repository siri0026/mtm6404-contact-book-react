import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db'

// 1. Contact details component
function Contact() {

  const params = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)

  // 2. Retrieve the selected contact
  useEffect(() => {
    getDoc(doc(db, 'contacts', params.id)).then((document) => {
      if (document.exists()) {
        setContact(document.data())
      }
    })
  }, [params.id])

  // 3. Delete contact with confirmation
  function handleDelete() {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      deleteDoc(doc(db, 'contacts', params.id)).then(() => {
        navigate('/')
      })
    }
  }

  // 4. Wait for contact information
  if (!contact) {
    return <p className="message">Loading contact...</p>
  }

  // 5. Display contact details
  return (
    <section>

      <Link to="/" className="back-link">
        ← Back to contacts
      </Link>

      <div className="page-heading">
        <p className="eyebrow">02 / CONTACT PROFILE</p>
        <h1>Contact details.</h1>
        <p className="subtitle">
          A closer look at your connection.
        </p>
      </div>

      <div className="detail-card">

        <div className="profile-header">
          <div className="avatar avatar-large">
            {contact.firstName.charAt(0)}
            {contact.lastName.charAt(0)}
          </div>

          <h2>
            {contact.firstName} {contact.lastName}
          </h2>

          <p>Personal contact</p>
        </div>

        <div className="info-row">
          <span>First name</span>
          <p>{contact.firstName}</p>
        </div>

        <div className="info-row">
          <span>Last name</span>
          <p>{contact.lastName}</p>
        </div>

        <div className="info-row">
          <span>Email address</span>
          <a href={'mailto:' + contact.email}>
            {contact.email}
          </a>
        </div>

        {/* 6. Edit and delete buttons */}
        <div className="actions">
          <Link
            to={'/contacts/' + params.id + '/edit'}
            className="button"
          >
            Edit contact
          </Link>

          <button
            className="button button-danger"
            onClick={handleDelete}
          >
            Delete contact
          </button>
        </div>

      </div>
    </section>
  )
}

export default Contact