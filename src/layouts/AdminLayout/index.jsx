import { Navigate, Outlet } from 'react-router-dom'
import { SideNavAdmin } from '../../components/SideNavAdmin'
import { Container } from './styles'

export function AdminLayout() {
  const userData = JSON.parse(
    localStorage.getItem('devburger:userData') || 'null',
  )

  const isAdmin = userData?.admin === true

  return isAdmin ? (
    <Container>
      <SideNavAdmin />
      <main>
        <section>
          <Outlet />
        </section>
      </main>
    </Container>
  ) : (
    <Navigate to="/login" replace />
  )
}
