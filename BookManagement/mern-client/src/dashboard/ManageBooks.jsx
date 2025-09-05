import React, { useEffect, useState } from "react";

const ManageBooks = () => {
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/all-books")
      .then((res) => res.json())
      .then((data) => setAllBooks(data));
  }, []);


  const fetchBooks = () => {
    fetch("http://localhost:5000/all-books")
      .then((res) => res.json())
      .then((data) => setAllBooks(data));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // delete abooks

  const handleDelete = (id) => {
    console.log(id);
    fetch(`http://localhost:5000/book/${id}`, {
      method: "DELETE",
    })
      .then(res => res.json())
      .then(data => {
        alert("Book deleted successfully!");
        fetchBooks(); // Refresh the list of books
      })
      .catch(error => console.error('Error:', error));
  }
  
  return (
    <div className="px-4 my-12">
      <h2 className="mb-8 text-3xl font-bold">Manage Your Books</h2>

      {/** table for book data */}

      <table class="min-w-full bg-white border border-gray-200 lg:w-[1180px]">
        <thead class="bg-gray-100">
          <tr>
            <th class="py-2 px-4 border-b border-gray-200 text-left">No.</th>
            <th class="py-2 px-4 border-b border-gray-200 text-left">
              Book Name
            </th>
            <th class="py-2 px-4 border-b border-gray-200 text-left">
              Author Name
            </th>
            <th class="py-2 px-4 border-b border-gray-200 text-left">
              Category
            </th>
            <th class="py-2 px-4 border-b border-gray-200 text-left">Price</th>
            <th class="py-2 px-4 border-b border-gray-200 text-left">
              Edit or Manage
            </th>
          </tr>
        </thead>

        {allBooks.map((book, index) => (
          <tbody class="divide-y" key={book._id}>
            <tr class="bg-white">
              <td class="py-2 px-4 border-b border-gray-200 text-gray-900">
                {index + 1}
              </td>
              <td class="py-2 px-4 border-b border-gray-200 text-gray-900">
                {book.bookTitle}
              </td>
              <td class="py-2 px-4 border-b border-gray-200">{book.authorName}</td>
              <td class="py-2 px-4 border-b border-gray-200">{book.category}</td>
              <td class="py-2 px-4 border-b border-gray-200">10.00</td>
              <td class="py-2 px-4 border-b border-gray-200">
                <a href={ `/admin/dashboard/edit-books/${book._id}`} class="text-cyan-600 hover:underline">
                  Edit
                </a>
                
                <button onClick={()=> handleDelete(book._id)} className="bg-red-600 px-4 py-1 m-1 font-semibold rounded-sm hover:bg-sky-600"> Delete </button>
              </td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
};

export default ManageBooks;
