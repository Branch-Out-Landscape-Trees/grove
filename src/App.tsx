import { Routes, Route, useLocation } from "react-router-dom"
import HomePage from "./pages/HomePage"
import PageNotFound from "./pages/PageNotFoundPage"
import { useConfigContext } from "./context/ConfigContext"
import { lazy, Suspense, useEffect } from "react"
import { initGA } from "./utils/analytics"
import { logPageView } from "./utils/analytics"
import { ToastContainer } from "react-toastify"

// Only the component showcase page needs this code, so the front page does not download it
const ComponentShowcasePage = lazy(() => import("./pages/ComponentShowcasePage"))

const App = () => {
  const { isDark } = useConfigContext()
  const location = useLocation()

  useEffect(() => {
    initGA()
  }, [])

  useEffect(() => {
    logPageView(location.pathname + location.search)
  }, [location])

  useEffect(() => {
    const root = window.document.documentElement

    if (isDark) {
      root.classList.add("dark")
      localStorage.setItem("color", "dark")
    } else {
      root.classList.remove("dark")
      localStorage.setItem("color", "light")
    }
  }, [isDark])

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/component-showcase"
          element={
            <Suspense fallback={<div className="p-8 text-center">Loading…</div>}>
              <ComponentShowcasePage />
            </Suspense>
          }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      <ToastContainer theme="colored" />
    </>
  )
}

export default App
