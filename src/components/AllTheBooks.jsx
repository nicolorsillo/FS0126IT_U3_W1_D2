import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ButtonGroup,
  CardText,
  CardFooter,
} from "react-bootstrap"
import { Component } from "react"

import fantasy from "../data/fantasy.json"
import history from "../data/history.json"
import horror from "../data/horror.json"
import romance from "../data/romance.json"
import scifi from "../data/scifi.json"

class AllTheBooks extends Component {
  state = {
    books: fantasy,
    categoryName: "Fantasy",
  }

  changeCategory = (newBooks, name) => {
    this.setState({
      books: newBooks,
      categoryName: name,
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
          </Col>
        </Row>

        <Row className="g-4">
          {this.state.books.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  style={{ height: "30rem", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{book.title}</Card.Title>
                  <CardText className="mt-auto">Price = {book.price}€</CardText>
                </Card.Body>
                <CardFooter>
                  <Button variant="primary" className="w-100">
                    Buy
                  </Button>
                </CardFooter>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default AllTheBooks
