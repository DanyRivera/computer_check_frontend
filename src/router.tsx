import { Routes, Route } from "react-router-dom"
import LoginPage from "./pages/LoginPage"

const AppRouter = () => {
  return (
    <Routes>
        <Route path="/login" element={<LoginPage />}/>
    </Routes>
  )
}

export default AppRouter
