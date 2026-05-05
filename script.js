const form = document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const query = document.getElementById("search-input").value;
    console.log(query);
})