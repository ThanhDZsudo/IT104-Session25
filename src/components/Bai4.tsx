import { Route, Routes } from 'react-router-dom'
import Register from './page/Register'

export default function Bai4() {
  return (
    <div>
      <Routes>
        <Route path='/register' element={<Register/>}/>
      </Routes>
    </div>
  )
}