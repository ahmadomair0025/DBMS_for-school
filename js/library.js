// ===== د کتابونو معلومات =====
let books = [
  {
    id: 1,
    name: "د پښتو لنډې کیسې",
    author: "احمد کریم",
    publisher: "دانش خپرندویه",
    totalCopies: 10,
    availableCopies: 7,
    language: "پښتو",
    cover: "images/book1.jpg", // دا به د عکس نوم وي
    coverFile: null,
    createdAt: "۱۴۰۳/۰۱/۰۱",
  },
  {
    id: 2,
    name: "اسلامي کلتور",
    author: "محمد حسن",
    publisher: "اسلامي خپرندویه",
    totalCopies: 8,
    availableCopies: 3,
    language: "دری",
    cover: "images/book2.jpg",
    coverFile: null,
    createdAt: "۱۴۰۳/۰۱/۰۵",
  },
  {
    id: 3,
    name: "د ماشومانو انګلیسي",
    author: "زهرا رحمانی",
    publisher: "سپید خپرندویه",
    totalCopies: 15,
    availableCopies: 12,
    language: "انګلیسي",
    cover: "images/book3.jpg",
    coverFile: null,
    createdAt: "۱۴۰۳/۰۱/۱۰",
  },
  {
    id: 4,
    name: "تاریخ افغانستان",
    author: "عبدالرحمن پژواک",
    publisher: "پښتو خپرندویه",
    totalCopies: 5,
    availableCopies: 2,
    language: "پښتو",
    cover: "images/book4.jpg",
    coverFile: null,
    createdAt: "۱۴۰۳/۰۱/۱۵",
  },
  {
    id: 5,
    name: "علمي تجربې",
    author: "مولوي محمد امین",
    publisher: "علمي خپرندویه",
    totalCopies: 12,
    availableCopies: 10,
    language: "دری",
    cover: "images/book5.jpg",
    coverFile: null,
    createdAt: "۱۴۰۳/۰۱/۲۰",
  },
];

// ===== د توضیح شویو کتابونو معلومات =====
let issuedBooks = [
  {
    id: 1,
    bookId: 1,
    bookName: "د پښتو لنډې کیسې",
    studentName: "علی احمد",
    fatherName: "محمد",
    studentClass: "۱۰",
    studentNumber: "۲۴۵۶",
    issueDate: "۱۴۰۳/۰۱/۱۰",
  },
  {
    id: 2,
    bookId: 2,
    bookName: "اسلامي کلتور",
    studentName: "فاطمه کریم",
    fatherName: "کریم",
    studentClass: "۹",
    studentNumber: "۲۴۸۹",
    issueDate: "۱۴۰۳/۰۱/۰۵",
  },
];

// ===== د عکسونو د ذخیره کولو لپاره =====
let coverImages = {};

// ===== متغیرونه =====
let currentPage = 1;
let rowsPerPage = 6;
let filteredBooks = [...books];
let currentEditId = null;
let currentTab = "books";

// ===== د پاڼې د پیلیدو فعالیت =====
document.addEventListener("DOMContentLoaded", function () {
  displayBooks();
  displayIssuedBooks();
  updateStats();
  populateIssueForm();

  // د عکس د نوم ښودلو لپاره
  const bookCover = document.getElementById("bookCover");
  if (bookCover) {
    bookCover.addEventListener("change", function (e) {
      const fileName = e.target.files[0]?.name;
      const imageNameSpan = document.getElementById("imageName");
      if (fileName) {
        imageNameSpan.innerHTML = `<i class="fas fa-check-circle"></i> ${fileName}`;
        imageNameSpan.style.display = "block";
      } else {
        imageNameSpan.style.display = "none";
      }
    });
  }
});

// ===== د کتابونو ښودل =====
function displayBooks() {
  const grid = document.getElementById("booksGrid");
  if (!grid) return;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedBooks = filteredBooks.slice(start, end);

  grid.innerHTML = "";

  if (paginatedBooks.length === 0) {
    grid.innerHTML =
      '<div class="empty-grid"><i class="fas fa-books"></i><br>هیڅ کتاب ونه موندل شو</div>';
    return;
  }

  paginatedBooks.forEach((book) => {
    const statusClass =
      book.availableCopies > 0 ? "status-available" : "status-issued";
    const statusText = book.availableCopies > 0 ? "موجود" : "توضیح شوی";

    // د عکس ښودل - که عکس شتون ولري، هغه وښایه، که نه نو avatar
    let coverSrc =
      book.cover ||
      `https://ui-avatars.com/api/?name=${book.name}&background=4CAF50&color=fff&size=100`;

    const card = document.createElement("div");
    card.className = "book-card";
    card.innerHTML = `
            <span class="book-status ${statusClass}">${statusText}</span>
            <div class="book-cover">
                <img src="${coverSrc}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" 
                     onerror="this.src='https://ui-avatars.com/api/?name=${book.name}&background=4CAF50&color=fff&size=100'">
            </div>
            <h3 class="book-title">${book.name}</h3>
            <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
            
            <div class="book-details">
                <div class="detail-item">
                    <div class="detail-label">ټول</div>
                    <div class="detail-value">${book.totalCopies}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">موجود</div>
                    <div class="detail-value">${book.availableCopies}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">ژبه</div>
                    <div class="detail-value">${book.language}</div>
                </div>
            </div>
            
            <p class="book-author"><i class="fas fa-building"></i> ${book.publisher || "نامعلوم"}</p>
            <p class="book-author"><i class="fas fa-calendar"></i> ${book.createdAt || "نامعلوم"}</p>
            
            <div class="book-actions">
                <button class="book-action-btn view-book-btn" onclick="viewBookDetails(${book.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="book-action-btn edit-book-btn" onclick="editBook(${book.id})">
                    <i class="fas fa-edit"></i>
                </button>
                ${
                  book.availableCopies > 0
                    ? `<button class="book-action-btn issue-book-btn" onclick="openIssueModalWithBook(${book.id})">
                        <i class="fas fa-book-open"></i>
                    </button>`
                    : ""
                }
                <button class="book-action-btn delete-book-btn" onclick="deleteBook(${book.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    grid.appendChild(card);
  });

  updatePagination("books");
}

// ===== د توضیح شویو کتابونو ښودل =====
function displayIssuedBooks() {
  const tbody = document.getElementById("issuedTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (issuedBooks.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="8" class="empty-table"><i class="fas fa-book-open"></i><br>هیڅ کتاب نه دی توضیح شوی</td></tr>';
    return;
  }

  issuedBooks.forEach((issue) => {
    const today = new Date();
    const parts = issue.issueDate.split("/");
    const issueDate = new Date(
      parseInt(parts[0]) + 621,
      parseInt(parts[1]) - 1,
      parseInt(parts[2]),
    );
    const dueDate = new Date(issueDate);
    dueDate.setDate(issueDate.getDate() + 14);

    const isLate = dueDate < today;
    const statusClass = isLate ? "status-late" : "status-ontime";
    const statusText = isLate ? "نېټه تېره شوې" : "فعال";

    const row = document.createElement("tr");
    row.innerHTML = `
            <td><strong>${issue.bookName}</strong></td>
            <td>${issue.studentName}</td>
            <td>${issue.fatherName}</td>
            <td>${issue.studentNumber}</td>
            <td>${issue.studentClass}</td>
            <td>${issue.issueDate}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="action-btn return-action" onclick="returnBook(${issue.id})">
                    <i class="fas fa-undo"></i> تسلیم
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });
}

// ===== د توضیح فورم ډکول =====
function populateIssueForm() {
  const bookSelect = document.getElementById("issueBookId");

  if (bookSelect) {
    bookSelect.innerHTML = '<option value="">یو کتاب انتخاب کړئ</option>';
    books
      .filter((b) => b.availableCopies > 0)
      .forEach((book) => {
        bookSelect.innerHTML += `<option value="${book.id}">${book.name} - ${book.author} (موجود: ${book.availableCopies})</option>`;
      });
  }
}

// ===== د کتاب توضیح کول =====
function issueBook(event) {
  event.preventDefault();

  const bookId = parseInt(document.getElementById("issueBookId").value);
  const studentName = document.getElementById("studentName").value.trim();
  const fatherName = document.getElementById("fatherName").value.trim();
  const studentNumber = document.getElementById("studentNumber").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();
  const issueDate = document.getElementById("issueDate").value.trim();

  if (!bookId) {
    showMessage("error", "مهرباني وکړئ کتاب انتخاب کړئ");
    return;
  }

  if (!studentName || !fatherName || !studentNumber || !studentClass) {
    showMessage("error", "مهرباني وکړئ د شاګرد ټول معلومات ډک کړئ");
    return;
  }

  const book = books.find((b) => b.id === bookId);

  if (!book) return;

  if (book.availableCopies <= 0) {
    showMessage("error", "دا کتاب موجود نه دی");
    return;
  }

  book.availableCopies--;

  const newIssue = {
    id: issuedBooks.length + 1,
    bookId: bookId,
    bookName: book.name,
    studentName: studentName,
    fatherName: fatherName,
    studentClass: studentClass,
    studentNumber: studentNumber,
    issueDate: issueDate || "۱۴۰۳/۰۱/۱۰",
  };

  issuedBooks.push(newIssue);
  filteredBooks = [...books];

  document.getElementById("issueForm").reset();

  closeModal("issueModal");
  displayBooks();
  displayIssuedBooks();
  updateStats();
  populateIssueForm();

  showMessage("success", `کتاب "${book.name}" په بریالیتوب سره توضیح شو`);
}

// ===== د کتاب تسلیمول =====
function returnBook(issueId) {
  if (confirm("آیا تاسو ډاډه یاست چې کتاب تسلیمیږي؟")) {
    const issue = issuedBooks.find((i) => i.id === issueId);
    if (!issue) return;

    const book = books.find((b) => b.id === issue.bookId);
    if (book) {
      book.availableCopies++;
    }

    issuedBooks = issuedBooks.filter((i) => i.id !== issueId);
    filteredBooks = [...books];

    displayBooks();
    displayIssuedBooks();
    updateStats();
    populateIssueForm();

    showMessage("success", "کتاب په بریالیتوب سره تسلیم شو");
  }
}

// ===== د ټب بدلول =====
function switchTab(tab) {
  currentTab = tab;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.getElementById(tab + "TabBtn").classList.add("active");

  document.querySelectorAll(".tab-content").forEach((content) => {
    content.style.display = "none";
  });
  document.getElementById(tab + "Section").style.display = "block";

  if (tab === "books") {
    currentPage = 1;
    displayBooks();
    document.getElementById("booksPagination").style.display = "flex";
  } else {
    document.getElementById("booksPagination").style.display = "none";
  }
}

// ===== د توضیح فورم پرانیستل =====
function openIssueModal() {
  populateIssueForm();
  document.getElementById("issueModal").classList.add("active");
}

function openIssueModalWithBook(bookId) {
  populateIssueForm();
  document.getElementById("issueBookId").value = bookId;
  document.getElementById("issueModal").classList.add("active");
}

// ===== د کتابونو احصایې تازه کول =====
function updateStats() {
  const totalBooks = books.reduce((sum, book) => sum + book.totalCopies, 0);
  const availableBooks = books.reduce(
    (sum, book) => sum + book.availableCopies,
    0,
  );
  const issuedCount = issuedBooks.length;

  document.getElementById("totalBooks").innerHTML = totalBooks;
  document.getElementById("availableBooks").innerHTML = availableBooks;
  document.getElementById("issuedBooks").innerHTML = issuedCount;
}

// ===== د مخونو شمېر تازه کول =====
function updatePagination(type) {
  const total = filteredBooks.length;
  const start = total === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const end = Math.min(start + rowsPerPage - 1, total);

  const pageInfo = document.getElementById("booksPageInfo");
  if (pageInfo) {
    pageInfo.innerHTML =
      total === 0 ? "۰ - ۰ له ۰" : `${start} - ${end} له ${total}`;
  }
}

// ===== مخونو حرکت =====
function nextPage(type) {
  const totalPages = Math.ceil(filteredBooks.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayBooks();
  }
}

function prevPage(type) {
  if (currentPage > 1) {
    currentPage--;
    displayBooks();
  }
}

// ===== لټون =====
function searchLibrary() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();

  if (currentTab === "books") {
    if (searchTerm === "") {
      filteredBooks = [...books];
    } else {
      filteredBooks = books.filter((book) => {
        return (
          book.name.toLowerCase().includes(searchTerm) ||
          book.author.toLowerCase().includes(searchTerm)
        );
      });
    }
    currentPage = 1;
    displayBooks();
  }
}

// ===== فلتر =====
function filterLibrary() {
  const statusFilter = document.getElementById("statusFilter").value;

  filteredBooks = books.filter((book) => {
    let match = true;
    if (statusFilter === "موجود" && book.availableCopies <= 0) match = false;
    if (statusFilter === "توضیح شوی" && book.availableCopies > 0) match = false;
    return match;
  });

  currentPage = 1;
  displayBooks();
}

// ===== فلتر بیا تنظیمول =====
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("statusFilter").value = "";

  filteredBooks = [...books];
  currentPage = 1;
  displayBooks();
}

// ===== مودال فعالیتونه =====
function openAddBookModal() {
  currentEditId = null;
  const modal = document.getElementById("bookModal");
  if (modal) {
    modal.classList.add("active");
    document.getElementById("bookForm").reset();
    document.getElementById("imageName").style.display = "none";
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");

  const detailsModal = document.getElementById("bookDetailsModal");
  if (detailsModal) {
    detailsModal.style.display = "none";
    detailsModal.remove();
  }
}

// ===== د عکس د نوم جوړول =====
function generateImageName(bookName, file) {
  const cleanName = bookName.replace(/[^a-zA-Z0-9]/g, "_");
  const timestamp = Date.now();
  const extension = file.name.split(".").pop();
  return `${cleanName}_${timestamp}.${extension}`;
}

// ===== د کتاب ثبتول =====
function saveBook(event) {
  event.preventDefault();

  const name = document.getElementById("bookName").value.trim();
  const author = document.getElementById("author").value.trim();

  if (!name || !author) {
    showMessage("error", "مهرباني وکړئ د کتاب نوم او لیکوال ډک کړئ");
    return;
  }

  const totalCopies =
    parseInt(document.getElementById("totalCopies").value) || 1;
  const photoFile = document.getElementById("bookCover").files[0];

  // د نن ورځې نیټه
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const createdAt = `${year - 621}/${month}/${day}`;

  let coverUrl = "";
  let imageName = "";

  if (photoFile) {
    // د عکس نوم جوړول
    imageName = generateImageName(name, photoFile);

    // د عکس URL جوړول (په ریښتیني حالت کې، دا باید سرور ته ولیږل شي)
    coverUrl = URL.createObjectURL(photoFile);

    // د عکس د نوم خوندي کول (د بیلګې په توګه)
    console.log(`عکس خوندي شو: ${imageName}`);
  } else {
    coverUrl = `https://ui-avatars.com/api/?name=${name}&background=4CAF50&color=fff&size=100`;
  }

  const bookData = {
    name: name,
    author: author,
    publisher: document.getElementById("publisher").value.trim(),
    totalCopies: totalCopies,
    availableCopies: totalCopies,
    language: document.getElementById("language").value,
    cover: coverUrl,
    coverFile: photoFile ? imageName : null,
    createdAt: createdAt,
  };

  if (currentEditId) {
    const index = books.findIndex((b) => b.id === currentEditId);
    if (index !== -1) {
      const oldAvailable = books[index].availableCopies;
      const diff = totalCopies - books[index].totalCopies;
      bookData.availableCopies = oldAvailable + diff;
      books[index] = { ...books[index], ...bookData };
      showMessage("success", "د کتاب معلومات تازه شول!");
    }
  } else {
    const newBook = {
      id: books.length + 1,
      ...bookData,
    };
    books.push(newBook);
    showMessage("success", "کتاب په بریالیتوب سره ثبت شو!");
  }

  filteredBooks = [...books];
  closeModal("bookModal");
  displayBooks();
  updateStats();
  populateIssueForm();
}

// ===== د کتاب سمول =====
function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;

  currentEditId = id;

  document.getElementById("bookName").value = book.name;
  document.getElementById("author").value = book.author;
  document.getElementById("publisher").value = book.publisher || "";
  document.getElementById("totalCopies").value = book.totalCopies;
  document.getElementById("language").value = book.language;

  document.getElementById("imageName").style.display = "none";

  const modal = document.getElementById("bookModal");
  if (modal) {
    modal.classList.add("active");
  }
}

// ===== د کتاب لرې کول =====
function deleteBook(id) {
  if (confirm("آیا تاسو ډاډه یاست چې غواړئ دا کتاب لرې کړئ؟")) {
    books = books.filter((b) => b.id !== id);
    filteredBooks = [...books];

    const totalPages = Math.ceil(filteredBooks.length / rowsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage = totalPages;
    }

    displayBooks();
    updateStats();
    populateIssueForm();
    showMessage("success", "کتاب په بریالیتوب سره لرې شو!");
  }
}

// ===== د کتاب بشپړ معلومات کتل =====
function viewBookDetails(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;

  const existingModal = document.getElementById("bookDetailsModal");
  if (existingModal) {
    existingModal.remove();
  }

  const statusClass =
    book.availableCopies > 0 ? "status-available" : "status-issued";
  const statusText = book.availableCopies > 0 ? "موجود" : "توضیح شوی";

  const detailsHtml = `
    <div class="details-modal" id="bookDetailsModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 3000; align-items: center; justify-content: center;">
        <div class="student-details-modal" style="background: white; width: 90%; max-width: 500px; border-radius: 20px;">
            <div class="student-details-header" style="background: #4CAF50; color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 20px 20px 0 0;">
                <h2><i class="fas fa-book"></i> د کتاب معلومات</h2>
                <button class="close-details-btn" onclick="closeModal('bookDetailsModal')" style="background: none; border: none; color: white; font-size: 2em; cursor: pointer;">&times;</button>
            </div>
            <div class="student-details-body" style="padding: 25px;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="width: 80px; height: 100px; margin: 0 auto 15px;">
                        <img src="${book.cover}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" 
                             onerror="this.src='https://ui-avatars.com/api/?name=${book.name}&background=4CAF50&color=fff&size=100'">
                    </div>
                    <h3 style="font-size: 1.5em; color: #333;">${book.name}</h3>
                    <p style="color: #666;"><i class="fas fa-user"></i> ${book.author}</p>
                </div>
                
                <div style="background: #f8f9fa; border-radius: 10px; padding: 15px; margin-bottom: 15px;">
                    <p><strong>خپرندوی:</strong> ${book.publisher || "-"}</p>
                    <p><strong>ژبه:</strong> ${book.language}</p>
                    <p><strong>ټول شمېر:</strong> ${book.totalCopies}</p>
                    <p><strong>موجود:</strong> ${book.availableCopies}</p>
                    <p><strong>توضیح شوي:</strong> ${book.totalCopies - book.availableCopies}</p>
                    <p><strong>د ثبت نیټه:</strong> ${book.createdAt || "-"}</p>
                    ${book.coverFile ? `<p><strong>د عکس نوم:</strong> ${book.coverFile}</p>` : ""}
                    <p><span class="book-status ${statusClass}" style="display: inline-block;">${statusText}</span></p>
                </div>
            </div>
            <div style="padding: 20px; border-top: 1px solid #e0e0e0; display: flex; justify-content: flex-end;">
                <button onclick="closeModal('bookDetailsModal')" style="background: #6c757d; color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer;">
                    بندول
                </button>
            </div>
        </div>
    </div>
    `;

  document.body.insertAdjacentHTML("beforeend", detailsHtml);
}

// ===== د کتابونو راپور چاپ =====
function printBooksReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د کتابونو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #4CAF50; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د کتابونو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>کتاب</th>
                    <th>لیکوال</th>
                    <th>ژبه</th>
                    <th>ټول شمېر</th>
                    <th>موجود</th>
                </tr>
            </thead>
            <tbody>
                ${books
                  .map(
                    (b) => `
                    <tr>
                        <td><strong>${b.name}</strong></td>
                        <td>${b.author}</td>
                        <td>${b.language}</td>
                        <td>${b.totalCopies}</td>
                        <td>${b.availableCopies}</td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د توضیح شویو کتابونو راپور چاپ =====
function printIssuedReport() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html dir="rtl">
    <head>
        <title>د توضیح شویو کتابونو راپور</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background: #f093fb; color: white; padding: 10px; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
        </style>
    </head>
    <body>
        <h1 style="text-align: center;">د توضیح شویو کتابونو راپور</h1>
        <table>
            <thead>
                <tr>
                    <th>کتاب</th>
                    <th>شاګرد</th>
                    <th>پلار نوم</th>
                    <th>اساس نمبر</th>
                    <th>صنف</th>
                    <th>د توضیح نیټه</th>
                </tr>
            </thead>
            <tbody>
                ${issuedBooks
                  .map(
                    (i) => `
                    <tr>
                        <td>${i.bookName}</td>
                        <td>${i.studentName}</td>
                        <td>${i.fatherName}</td>
                        <td>${i.studentNumber}</td>
                        <td>${i.studentClass}</td>
                        <td>${i.issueDate}</td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    </body>
    </html>
    `);
  printWindow.document.close();
  printWindow.print();
}

// ===== د پیغام ښودل =====
function showMessage(type, text) {
  const messageDiv = document.createElement("div");
  messageDiv.className =
    type === "success" ? "success-message" : "error-message";
  messageDiv.style.cssText = `
        background: ${type === "success" ? "#d4edda" : "#f8d7da"};
        color: ${type === "success" ? "#155724" : "#721c24"};
        padding: 10px 15px;
        border-radius: 5px;
        margin-bottom: 15px;
        text-align: center;
        border-right: 3px solid ${type === "success" ? "#4CAF50" : "#f55"};
    `;
  messageDiv.innerHTML = `<i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i> ${text}`;

  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.insertBefore(messageDiv, mainContent.firstChild);
  }

  setTimeout(() => messageDiv.remove(), 3000);
}
