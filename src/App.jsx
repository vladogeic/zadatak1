import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import VoznePregled from './pages/voznje/VoznePregled'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.VOZNJE} element={<VoznePregled />} />
      </Routes>
      <hr />
      &copy; Taxi vožnje | Boran Senaši
    </Container>
  )
}

export default App
