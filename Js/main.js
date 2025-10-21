var urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i;
var nameRegex = /^[\w\s]{3,}$/i;

function validateNameInput() {
  var nameInput = document.getElementById('bookmarkName');
  
  if (nameInput.value.length === 0) {
    nameInput.classList.remove('is-valid', 'is-invalid');
  } else if (nameRegex.test(nameInput.value)) {
    nameInput.classList.remove('is-invalid');
    nameInput.classList.add('is-valid');
  } else {
    nameInput.classList.remove('is-valid');
    nameInput.classList.add('is-invalid');
  }
}

function validateURLInput() {
  var urlInput = document.getElementById('bookmarkURL');
  
  if (urlInput.value.length === 0) {
    urlInput.classList.remove('is-valid', 'is-invalid');
  } else if (urlRegex.test(urlInput.value)) {
    urlInput.classList.remove('is-invalid');
    urlInput.classList.add('is-valid');
  } else {
    urlInput.classList.remove('is-valid');
    urlInput.classList.add('is-invalid');
  }
}

function showError(errors) {
  var boxInfo = document.querySelector('.box-info');
  var rulesList = document.querySelector('.rules');
  
  rulesList.innerHTML = '';
  
  errors.forEach(error => {
    var li = document.createElement('li');
    li.innerHTML = `<i class="fa-regular fa-circle-right p-2"></i>${error}`;
    rulesList.appendChild(li);
  });
  
  boxInfo.classList.remove('d-none');
  
  // Close modal on X button
  document.getElementById('closeBtn').onclick = () => {
    boxInfo.classList.add('d-none');
  };
  
  // Close modal when clicking outside
  boxInfo.onclick = (e) => {
    if (e.target === e.currentTarget) {
      boxInfo.classList.add('d-none');
    }
  };
}

function saveBookmark() {
  var name = document.getElementById('bookmarkName').value;
  var url = document.getElementById('bookmarkURL').value;
  var errors = [];

  // Validate name
  if (!nameRegex.test(name)) {
    errors.push("Site name must contain at least 3 characters");
  }

  // Validate URL
  if (!urlRegex.test(url)) {
    errors.push("Site URL must be a valid one");
  }

  // Show errors
  if (errors.length > 0) {
    showError(errors);
    return;
  }

  // adding https:// lw msh mwgooda
  var formattedURL = url.match(/^https?:\/\//) ? url : 'https://' + url;

  // Get bookmarks from localStorage
  var bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

  // Add new bookmark
  bookmarks.push({ name, url: formattedURL });

  // Save to localStorage
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

  // Clear inputs
  document.getElementById('bookmarkName').value = '';
  document.getElementById('bookmarkURL').value = '';
  document.getElementById('bookmarkName').classList.remove('is-valid', 'is-invalid');
  document.getElementById('bookmarkURL').classList.remove('is-valid', 'is-invalid');

  // Display bookmarks
  displayBookmarks();
}

function displayBookmarks() {
  var bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  var tableBody = document.getElementById('tableContent');
  tableBody.innerHTML = '';

  if (bookmarks.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="4">Enter Bookmark argook</td></tr>';
    return;
  }

  bookmarks.forEach((bookmark, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td>
          <button class="btn btn-visit" onclick="visitBookmark(${index})">
            <i class="fa-solid fa-eye pe-2"></i>
          </button>
        </td>
        <td>
          <button class="btn btn-delete" onclick="deleteBookmark(${index})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

function visitBookmark(index) {
  var bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  window.open(bookmarks[index].url, '_blank');
}

function deleteBookmark(index) {
  var bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  bookmarks.splice(index, 1);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  displayBookmarks();
}

displayBookmarks();
