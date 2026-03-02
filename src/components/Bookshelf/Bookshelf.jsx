import { useState } from "react";

const Bookshelf = () => {
  // books state
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ])

  // controlled form state
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  })

  // a. handleInputChange
  const handleInputChange = (event) => {
    const { name, value } = event.target

    setNewBook((prevBook) => ({
      ...prevBook,
      [name]: value,
    }))
  }

  // b. handleSubmit
  const handleSubmit = (event) => {
    event.preventDefault()

    setBooks((prevBooks) => [
      ...prevBooks,
      newBook,
    ])

    // reset form
    setNewBook({
      title: "",
      author: "",
    })
  }

  return (
    <div>
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={newBook.title}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label>Author</label>
          <input
            type="text"
            name="author"
            value={newBook.author}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit">Add Book</button>
      </form>

      {/* Books List */}
      <div>
        {books.map((book, index) => (
          <div key={index}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  )
};

export default Bookshelf;