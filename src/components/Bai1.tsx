import { Routes, Route } from "react-router-dom";
import Home from "./page/Home";

export default function Bai1() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes>
    </div>
  )
}