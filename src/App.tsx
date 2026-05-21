import { Outlet } from "react-router-dom"
import HeaderComponent from "./components/header"

export function App() {
  return (
    <>
      <HeaderComponent />
      <main className="pt-24 min-h-screen pb-20 md:pb-12">
        <Outlet />
      </main>
    </>
  )
}
