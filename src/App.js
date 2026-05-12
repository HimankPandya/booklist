import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [books,setBooks] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(true);

  // now npm install axios

  useEffect(() => {
    const fetchBooks = async() => {
      try {
        const response = await axios.get(`https://openlibrary.org/subjects/science_fiction.json?limit=10`);
        setBooks(response.data.works);
      } catch(err) {
        setError('Faild to fetch books');
      } finally {
        setLoading(false);
        setError(false);
      }
    }
    fetchBooks();
  });
  if(loading) return <h2>Loading...</h2>
  if(error) return <h2>Error Found</h2>

  return (
    <div className="App">
      <h1>Book Showcase</h1>
      <ul style={{listStyleType:'none'}}>
        {books.map((book) => (
          <li>
            <h3>{book.title}</h3>
            <p><b>Published Year:{book.first_publish_year}</b></p>
            <img src={`https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`} alt='Not found'/>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
