import { Container, Row, Col, Button, ButtonGroup, Form } from "react-bootstrap"
import { Component } from "react"
import SingleBook from "./SingleBook"

import fantasy from "../data/fantasy.json"
import history from "../data/history.json"
import horror from "../data/horror.json"
import romance from "../data/romance.json"
import scifi from "../data/scifi.json"

class BookList extends Component {
  state = {
    books: fantasy,
    categoryName: "Fantasy",
    searchQuery: "",
  }

  changeCategory = (newBooks, name) => {
    this.setState({
      books: newBooks,
      categoryName: name,
      searchQuery: "",
    })
  }

  render() {
    return (
      <Container className="mt-5">
        <Row className="my-3 text-center">
          <Col>
            <h1>Epi-Book - {this.state.categoryName}</h1>

            <ButtonGroup className="my-3">
              <Button
                variant="outline-light"
                onClick={() => this.changeCategory(fantasy, "Fantasy")}
              >
                Fantasy
              </Button>
              <Button
                variant="outline-light"
                onClick={() => this.changeCategory(history, "History")}
              >
                History
              </Button>
              <Button
                variant="outline-light"
                onClick={() => this.changeCategory(horror, "Horror")}
              >
                Horror
              </Button>
              <Button
                variant="outline-light"
                onClick={() => this.changeCategory(romance, "Romance")}
              >
                Romance
              </Button>
              <Button
                variant="outline-light"
                onClick={() => this.changeCategory(scifi, "SciFi")}
              >
                SciFi
              </Button>
            </ButtonGroup>

            <Form.Group className="mb-5 d-flex flex-column align-items-baseline">
              <Form.Label htmlFor="cercaUnLibro">Search</Form.Label>
              <Form.Control
                id="cercaUnLibro"
                type="text"
                placeholder="Cerca un libro..."
                value={this.state.searchQuery}
                onChange={(e) => this.setState({ searchQuery: e.target.value })}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="g-4">
          {this.state.books
            .filter((book) =>
              book.title
                .toLowerCase()
                .includes(this.state.searchQuery.toLowerCase()),
            )
            .map((book) => (
              <SingleBook key={book.asin} book={book} />
            ))}
        </Row>
      </Container>
    )
  }
}

export default BookList
