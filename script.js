async function searchDrug() {
    const query = document.getElementById("searchInput").value;
    const filter = document.getElementById("filterType").value;
    const resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = "Loading...";

    try {
        const response = await fetch(
            `https://api.fda.gov/drug/label.json?limit=10&search=active_ingredient:${query}`
        );

        if (!response.ok) throw new Error("API error");

        const data = await response.json();

        let items = data.results;

        // filtering
        if (filter) {
            items = items.filter(item =>
                item.product_type && item.product_type[0].toLowerCase().includes(filter)
            );
        }

        if (items.length === 0) {
            resultsDiv.innerHTML = "No results found.";
            return;
        }

        resultsDiv.innerHTML = "";

        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3>${item.openfda?.brand_name?.[0] || "Unknown Name"}</h3>
                <p><strong>Purpose:</strong> ${item.purpose?.[0] || "No information"}</p>
                <p><strong>Active Ingredient:</strong> ${item.active_ingredient?.[0] || "N/A"}</p>
                <p><strong>Warning:</strong> ${item.warnings?.[0] || "None listed"}</p>
            `;
            resultsDiv.appendChild(card);
        });

    } catch (error) {
        resultsDiv.innerHTML = "Error fetching data. Try again.";
    }
}
