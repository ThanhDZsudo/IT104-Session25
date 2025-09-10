import { Routes, Route } from "react-router-dom";
import ListUser from "./page/ListUser";
import UserDetail from "./page/UserDetail";

export default function Bai8() {
  return (
      <Routes>
        <Route path="/" element={<ListUser />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
  );
}