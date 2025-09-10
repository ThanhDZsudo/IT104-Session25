import CustomLink from './page/CustomLink'
import HomePage from './page/HomePage'
import NotFound from './page/NotFound'
import { Route, Routes } from 'react-router-dom'

export default function Bai7() {
  return (
    <div>
      <CustomLink />
      <Routes>
        <Route path="/home-page" element={<HomePage />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}