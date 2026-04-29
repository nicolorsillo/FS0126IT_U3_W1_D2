import { Col, Card, Button, CardText, CardFooter } from "react-bootstrap"
import { Component } from "react"

class SingleBook extends Component {
  state = {
    selected: false,
  }

  render() {
    const { book } = this.props

    return (
      <Col xs={12} sm={6} md={4} lg={3}>
        <Card
          className="h-100"
          style={{ border: this.state.selected ? "3px solid red" : "none" }}
        >
          <Card.Img
            variant="top"
            src={book.img}
            style={{ height: "30rem", objectFit: "cover", cursor: "pointer" }}
            onClick={() => this.setState({ selected: !this.state.selected })}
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
    )
  }
}

export default SingleBook
