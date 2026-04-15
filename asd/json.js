

let timeout = null;

document.getElementById("searchInput").addEventListener("keyup", function () {
    clearTimeout(timeout);
    timeout = setTimeout(searchData, 400); // debounce
});

// 🔍 Main search function
function searchData() {
    const keyword = document.getElementById("searchInput").value;
    const category = document.getElementById("categoryFilter").value;
    const status = document.getElementById("statusFilter").value;

    // 👉 Replace with your real API endpoint
    const url = `/api/instruments?keyword=${keyword}&category=${category}&status=${status}`;

    fetch(url)
        .then(res => res.json())
        .then(data => renderResults(data))
        .catch(err => console.error(err));
}

// 🧾 Render results
function renderResults(data) {
    const container = document.getElementById("results");
    container.innerHTML = "";

    if (!data.length) {
        container.innerHTML = "<p>No results found</p>";
        return;
    }

    data.forEach(item => {
        const div = document.createElement("div");
        div.className = "result-item";
        div.innerHTML = `
            <strong>${item.id}</strong> - ${item.name} 
            <br>
            Category: ${item.category} | Status: ${item.status}
        `;
        container.appendChild(div);
    });
}
