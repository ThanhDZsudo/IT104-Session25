import { Route, Routes } from 'react-router-dom'
import Login from './page/Login'

export default function Bai3() {
  return (
    <div>
      <Routes>
        <Route path='/login' element={<Login/>}/>
      </Routes>
    </div>
  )
}