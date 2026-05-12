import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Detail from '../pages/Detail'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/recipe/:id' element={<Detail />} />
    </Routes>
  )
}

export default AppRoutes