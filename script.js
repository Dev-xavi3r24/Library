const myLibrary = [];

// the constructor...
function Book(author, title, pages, read, comments) {
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.read = read;
  this.comments = comments;
  this.id = crypto.randomUUID()
}
//create prototype
Book.prototype.toggleRead = function(){
  this.read = !this.read; 
};

function addBookToLibrary(author, title, pages, read, comments) {
  const book = new Book(author, title, pages, read, comments);
  myLibrary.push(book);
}

addBookToLibrary("Peter", "Myself and I", 234, false, "I liked it");
addBookToLibrary("Juan", "Myself and I", 34, true, "I liked it so much");

//create function displayBooks

function displayBooks(){
document.getElementById("library").replaceChildren();
 myLibrary.forEach((book) => {
  const card = document.createElement("div");
  card.classList.add("book_Card");
  card.dataset.id = book.id
  const bookTitle = document.createElement("p");
  bookTitle.textContent = book.title;
  card.appendChild(bookTitle);

  const bookAuthor = document.createElement("p");
  bookAuthor.textContent = book.author;
  card.appendChild(bookAuthor);

  const bookPages = document.createElement("p");
  bookPages.textContent = book.pages;
  card.appendChild(bookPages);

  const bookRead = document.createElement("p");
  bookRead.textContent = book.read ? "Read": "Not read yet";
  card.appendChild(bookRead);

  const comments = document.createElement("textarea");
  comments.textContent = book.comments ? book.comments : "No comments";
  card.appendChild(comments);

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove"; 
  card.appendChild(removeBtn);

   removeBtn.addEventListener("click", () => {
     const index = myLibrary.findIndex((b) => b.id === book.id);
     myLibrary.splice(index, 1);
     displayBooks();
   });
   //create changeReadStatusBtn and Event listener
   
   const changeReadStatusBtn = document.createElement("button");
   changeReadStatusBtn.textContent = "Change Read Status";
   card.appendChild(changeReadStatusBtn);

   changeReadStatusBtn.addEventListener("click", () => {
     book.toggleRead();
     displayBooks();
   })
   
   document.getElementById("library").appendChild(card);
 
 });
}

const newBookBtn = document.getElementById("newBookBtn");

const bookDialog = document.getElementById("bookDialog");

newBookBtn.addEventListener( "click", () => {
  bookDialog.showModal()
});
// create cancelBtn


const bookForm = document.getElementById("bookForm");

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const author = document.getElementById("author").value;
  const title = document.getElementById("title").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;
  const comments = document.getElementById("comments").value;
  addBookToLibrary(author, title, pages, read, comments);
  displayBooks();
  bookDialog.close();
  bookForm.reset();
});

const cancelBtn = document.getElementById("cancelBtn");

cancelBtn.addEventListener("click", () =>{
  bookDialog.close();
  bookForm.reset();
})

displayBooks();