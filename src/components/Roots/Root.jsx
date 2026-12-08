import { Outlet } from "react-router"
import Header from "../header/header.jsx"
import Container from "../Container/Container.jsx"
import Footer from "../Footer/Footer.jsx"
const Root = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Container className="flex-1">
        <Outlet> </Outlet>
      </Container>
      <Footer />
    </div>
  )
}

export default Root