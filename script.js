     let query = "";
     let startIndex = 0;
     const maxResults = 12;

        function newSearch() {
            query = document.getElementById('searchBox').value.trim();
            startIndex = 0;
            document.getElementById('bookResults').innerHTML = "";
            document.getElementById('loadMoreBtn').style.display = "none";
            if (query === "") {
                document.getElementById('bookResults').innerHTML = "<p class='text-center text-danger'>Please enter a search term.</p>";
                return;
            }
            fetchBooks();
        }

        function loadMoreBooks() {
            fetchBooks();
        }

        function fetchBooks() {
            let resultsDiv = document.getElementById('bookResults');
            let spinner = document.getElementById('loadingSpinner');

            spinner.style.display = "block";

            fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${maxResults}`)
                .then(response => response.json())
                .then(data => {
                    spinner.style.display = "none";

                    if (!data.items) {
                        if (startIndex === 0) {
                            resultsDiv.innerHTML = "<p class='text-center text-warning'>No books found.</p>";
                        }
                        return;
                    }

                    data.items.forEach(book => {
                        let info = book.volumeInfo;
                        let title = info.title || "No Title";
                        let authors = info.authors ? info.authors.join(", ") : "Unknown Author";
                        let thumbnail = info.imageLinks ? info.imageLinks.thumbnail : "https://via.placeholder.com/128x200";
                        let previewLink = info.previewLink || "#";
                        let publishedDate = info.publishedDate ? info.publishedDate.substring(0, 4) : "N/A";
                        let pageCount = info.pageCount || "N/A";
                        let averageRating = info.averageRating ? `${info.averageRating} ⭐` : "No Rating";

                        resultsDiv.innerHTML += `
                            <div class="col-md-3">
                                <div class="card h-100 shadow-sm">
                                    <img src="${thumbnail}" class="card-img-top" alt="Book Cover">
                                    <div class="card-body d-flex flex-column">
                                        <h6 class="card-title">${title}</h6>
                                        <p class="text-muted">by ${authors}</p>
                                        <small class="text-secondary">Published: ${publishedDate}</small>
                                        <small class="text-secondary">Pages: ${pageCount}</small>
                                        <small class="text-secondary">Rating: ${averageRating}</small>
                                        <a href="${previewLink}" target="_blank" class="btn btn-sm btn-primary mt-auto">Preview</a>
                                    </div>
                                </div>
                            </div>
                        `;
                    });

                    startIndex += maxResults;

                    if (data.totalItems > startIndex) {
                        document.getElementById('loadMoreBtn').style.display = "inline-block";
                    } else {
                        document.getElementById('loadMoreBtn').style.display = "none";
                    }
                })
                .catch(error => {
                    spinner.style.display = "none";
                    resultsDiv.innerHTML += "<p class='text-center text-danger'>Error fetching books. Try again.</p>";
                    console.error(error);
                });
        }

