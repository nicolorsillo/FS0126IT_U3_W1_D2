import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import MyNav from "./components/MyNav"
import MyFooter from "./components/MyFooter"
import BookList from "./components/BookList"

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <header className="position-sticky sticky-top">
        <MyNav />
      </header>
      <main className="flex-grow-1">
        <BookList />
      </main>
      <footer className="mt-5">
        <MyFooter />
      </footer>
    </div>
  )
}

export default App
