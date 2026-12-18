import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Contacts from './routes/Contacts'
import Contact from './routes/Contact'
import NewContact from './routes/NewContact'
import EditContact from './routes/EditContact'

// 1. Set up the application routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Contacts />
      },
      {
        path: '/contacts/new',
        element: <NewContact />
      },
      {
        path: '/contacts/:id',
        element: <Contact />
      },
      {
        path: '/contacts/:id/edit',
        element: <EditContact />
      }
    ]
  }
])

export default router