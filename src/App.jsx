import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

const GET_BOOKS = gql`
  query {
    books {
      id
      title
      author
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Books</h1>
      {data.books.map((book) => (
        <div key={book.id}>
          <p>{book.title}</p>
          <p>{book.author}</p>
        </div>
      ))}
    </div>
  );
}

export default App;