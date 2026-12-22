import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export const DefaultLayout = () => {
  return (
    <div>
        {/* nav bar */}
        <Header />
        {/* actual page content */}
        <main className='main'>
            <Outlet />
        </main>
        {/* footer */}

        <Footer />
    </div>
  )
}
