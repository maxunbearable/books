const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function getAllBooks() {
  try {
    console.log('\n=== Get All Books (Async/Await) ===');
    const response = await axios.get(`${BASE_URL}/books`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}

function searchByISBN(isbn) {
  console.log('\n=== Search by ISBN (Promises) ===');
  return axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(response => {
      console.log(JSON.stringify(response.data, null, 2));
      return response.data;
    })
    .catch(error => {
      console.error('Error:', error.message);
      throw error;
    });
}

async function searchByAuthor(author) {
  try {
    console.log('\n=== Search by Author ===');
    const response = await axios.get(`${BASE_URL}/books/author/${encodeURIComponent(author)}`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}

async function searchByTitle(title) {
  try {
    console.log('\n=== Search by Title ===');
    const response = await axios.get(`${BASE_URL}/books/title/${encodeURIComponent(title)}`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}

async function main() {
  console.log('\n======================================');
  console.log('Book Shop Client - Testing All Tasks');
  console.log('======================================');
  
  await getAllBooks();
  await searchByISBN('978-0-13-468599-1');
  await searchByAuthor('Robert C. Martin');
  await searchByTitle('JavaScript');
  
  console.log('\n======================================');
  console.log('All tests completed');
  console.log('======================================\n');
}

main();

module.exports = { getAllBooks, searchByISBN, searchByAuthor, searchByTitle };
