import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import MyNav from "./components/MyNav"
import MyFooter from "./components/MyFooter"
import AllTheBooks from "./components/AllTheBooks"

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <header className="position-sticky sticky-top">
        <MyNav />
      </header>
      <main className="flex-grow-1">
        <AllTheBooks />
      </main>
      <footer className="position-sticky sticky-bottom">
        <MyFooter />
      </footer>
    </div>
  )
}

export default App
