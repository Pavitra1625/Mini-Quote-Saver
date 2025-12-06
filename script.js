let quotes = JSON.parse(localStorage.getItem("quotesDB")) || [];

// Load quotes on page load
window.onload = function () {
    displayQuotes();
};

// Add a new quote
function addQuote() {
    const quoteInput = document.getElementById("quoteInput");
    const authorInput = document.getElementById("authorInput");

    const quoteText = quoteInput.value.trim();
    const author = authorInput.value.trim();

    if (quoteText === "") {
        alert("Please enter a quote.");
        return;
    }

    const newQuote = {
        text: quoteText,
        author: author || "Unknown",
        id: Date.now()
    };

    quotes.push(newQuote);

    // Save to localStorage
    localStorage.setItem("quotesDB", JSON.stringify(quotes));

    // Update UI
    displayQuotes();

    // Clear inputs
    quoteInput.value = "";
    authorInput.value = "";
}

// Display all quotes
function displayQuotes() {
    const container = document.getElementById("quotesList");
    const countBox = document.getElementById("quoteCount");

    container.innerHTML = "";

    if (quotes.length === 0) {
        container.innerHTML = `<div class="empty-state">No quotes saved yet.</div>`;
        countBox.innerText = "0 quotes saved";
        return;
    }

    quotes.forEach(quote => {
        const item = document.createElement("div");
        item.classList.add("quote-item");

        item.innerHTML = `
            <div class="quote-text">"${quote.text}"</div>
            <div class="quote-author">— ${quote.author}</div>
            <button class="delete-btn" onclick="deleteQuote(${quote.id})">×</button>
        `;

        container.appendChild(item);
    });

    countBox.innerText = `${quotes.length} quotes saved`;
}

// Delete a quote
function deleteQuote(id) {
    quotes = quotes.filter(q => q.id !== id);

    // Update localStorage
    localStorage.setItem("quotesDB", JSON.stringify(quotes));

    // Update UI
    displayQuotes();
}
