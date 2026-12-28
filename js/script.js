document.addEventListener("DOMContentLoaded", function () {

	// SIDEBAR NAVIGATION

	const menuLinks = document.querySelectorAll(".sidebar a");

	const sections = document.querySelectorAll(".section");

	menuLinks.forEach(function(link) {

	    link.addEventListener("click", function(event) {

	        event.preventDefault();

	        const targetId = link.getAttribute("href");

	        sections.forEach(function(section) {

	            section.style.display = "none";

	        });

	        const targetSection = document.querySelector(targetId);

	        if (targetSection) {

	            targetSection.style.display = "block";

	        }

	        menuLinks.forEach(function(item) {

	            item.classList.remove("active");

	        });

	        link.classList.add("active");

	    });

	});

	// SHOW DASHBOARD BY DEFAULT

	sections.forEach(function(section) {

	    section.style.display = "none";

	});

	const dashboardSection = document.querySelector("#dashboard");

	if (dashboardSection) {

	    dashboardSection.style.display = "block";

	}

	menuLinks.forEach(function(link) {

	    link.classList.remove("active");

	    if (link.getAttribute("href") === "#dashboard") {

	        link.classList.add("active");

	    }

	});


	
	function updateRecordsTable() {

	    let records = JSON.parse(
	        localStorage.getItem("foodRecords") || "[]"
	    );

	    let table = document.getElementById("recordsTable");

	    table.innerHTML = "";

	    const searchInput = document.getElementById("searchFood");

	    const searchText = searchInput
	        ? searchInput.value.trim().toLowerCase()
	        : "";

	    const filteredRecords = records.filter(function(record) {
	        return record.name.toLowerCase().includes(searchText);
	    });

	    filteredRecords.forEach(function(record) {

	        let row = document.createElement("tr");

	        row.innerHTML = `

	            <td>${record.name}</td>

	            <td>${record.date}</td>

	            <td>${record.prepared}</td>

	            <td>${record.sold}</td>

	            <td>${record.wasted}</td>

	            <td>
	                <button onclick="editRecord('${record.name}')">Edit</button>

	                <button onclick="deleteRecord('${record.name}')">Delete</button>
	            </td>

	        `;

	        table.appendChild(row);

	    });
		
		if (filteredRecords.length === 0) {

		    let row = document.createElement("tr");

		    row.innerHTML = `
		        <td colspan="6" style="text-align:center;">
		            No Food Records Found!
		        </td>
		    `;

		    table.appendChild(row);
		}

	}
	

	
	function editRecord(foodName) {

	    let records = JSON.parse(
	        localStorage.getItem("foodRecords") || "[]"
	    );

	    let record = records.find(function(item) {
	        return item.name === foodName;
	    });

	    if (record) {

	        editingRecordName = record.name;

	        document.getElementById("foodName").value = record.name;

	        document.getElementById("foodDate").value = record.date;

	        document.getElementById("foodPrepared").value = record.prepared;

	        document.getElementById("foodSold").value = record.sold;

	        sections.forEach(function(section) {
	            section.style.display = "none";
	        });

	        document.getElementById("food-management").style.display = "block";

	        menuLinks.forEach(function(link) {
	            link.classList.remove("active");

	            if (link.getAttribute("href") === "#food-management") {
	                link.classList.add("active");
	            }
	        });

	    }
	}

	window.editRecord = editRecord;
	
	function deleteRecord(foodName) {

	    if (!confirm("Are you sure you want to delete this food record?")) {
	        return;
	    }

	    let records = JSON.parse(
	        localStorage.getItem("foodRecords") || "[]"
	    );

	    const index = records.findIndex(function(record) {
	        return record.name === foodName;
	    });

	    if (index !== -1) {

	        records.splice(index, 1);

	        localStorage.setItem(
	            "foodRecords",
	            JSON.stringify(records)
	        );

	        updateDashboard();
	        updateRecordsTable();
	        updateWasteTable();
	        updateReports();

	        alert("Food Record Deleted Successfully!");
	    }
	}

	window.deleteRecord = deleteRecord;

	function updateWasteTable() {

	    let records = JSON.parse(

	        localStorage.getItem("foodRecords") || "[]"

	    );

	    let wasteTable = document.getElementById("wasteTable");

	    wasteTable.innerHTML = "";

	    records.forEach(function(record) {

	        let percentage = record.prepared > 0

	            ? (record.wasted / record.prepared) * 100

	            : 0;

	        let row = document.createElement("tr");

	        row.innerHTML = `

	            <td>${record.name}</td>

	            <td>${record.prepared}</td>

	            <td>${record.sold}</td>

	            <td>${record.wasted}</td>

	            <td>${percentage.toFixed(1)}%</td>

	        `;

	        wasteTable.appendChild(row);

	    });

	}

	function updateReports() {

	    let records = JSON.parse(

	        localStorage.getItem("foodRecords") || "[]"

	    );

	    let totalPrepared = 0;

	    let totalSold = 0;

	    let totalWasted = 0;

	    records.forEach(function(record) {

	        totalPrepared += record.prepared;

	        totalSold += record.sold;

	        totalWasted += record.wasted;

	    });

	    document.getElementById("reportRecords").textContent =

	        records.length;

	    document.getElementById("reportPrepared").textContent =

	        totalPrepared;

	    document.getElementById("reportSold").textContent =

	        totalSold;

	    document.getElementById("reportWasted").textContent =

	        totalWasted;

	}
	const searchFood = document.getElementById("searchFood");

	if (searchFood) {
	    searchFood.addEventListener("input", function() {
	        updateRecordsTable();
	    });
	}
	// DASHBOARD DATE FILTER

	const dashboardDate = document.getElementById("dashboardDate");

	const clearDateFilter = document.getElementById("clearDateFilter");

	if (dashboardDate) {
	    dashboardDate.addEventListener("change", function() {
	        updateDashboard();
	    });
	}

	if (clearDateFilter) {
	    clearDateFilter.addEventListener("click", function() {

	        dashboardDate.value = "";

	        updateDashboard();

	    });
	}
	// DASHBOARD EXPORT REPORT

	const exportDashboard = document.getElementById("exportDashboard");

	if (exportDashboard) {

	    exportDashboard.addEventListener("click", function() {

	        const dashboard = document.getElementById("dashboard");

	        const printWindow = window.open("", "_blank");

	        if (!printWindow) {
	            alert("Please allow pop-ups to download the report.");
	            return;
	        }

	        const report = dashboard.cloneNode(true);

	        const originalCanvases = dashboard.querySelectorAll("canvas");
	        const clonedCanvases = report.querySelectorAll("canvas");

	        originalCanvases.forEach(function(canvas, index) {

	            const image = document.createElement("img");

	            image.src = canvas.toDataURL("image/png");
	            image.style.width = "100%";

	            clonedCanvases[index].replaceWith(image);

	        });

	        printWindow.document.write(`
	            <html>
	            <head>
	                <title>Food Waste Dashboard Report</title>

	                <style>
	                    body {
	                        font-family: Arial, sans-serif;
	                        padding: 20px;
	                    }

	                    .cards {
	                        display: grid;
	                        grid-template-columns: repeat(2, 1fr);
	                        gap: 15px;
	                    }

	                    .card, .chart-card {
	                        padding: 15px;
	                        border: 1px solid #ccc;
	                        margin-bottom: 15px;
	                    }

	                    button, input {
	                        display: none;
	                    }

	                    h2, h3 {
	                        color: #333;
	                    }
	                </style>
	            </head>

	            <body>
	                ${report.outerHTML}
	            </body>
	            </html>
	        `);

	        printWindow.document.close();

	        printWindow.onload = function() {
	            printWindow.print();
	        };

	    });

	}
	const predictButton = document.getElementById("predictButton");

	predictButton.addEventListener("click", function() {

	    const foodName = document.getElementById("predictionFoodName")

	        .value.trim().toLowerCase();

	    const records = JSON.parse(

	        localStorage.getItem("foodRecords") || "[]"

	    );

	    if (!foodName) {

	        alert("Please enter a food name!");

	        return;

	    }

	    const foodRecords = records.filter(function(record) {

	        return record.name.toLowerCase() === foodName;

	    });

	    if (foodRecords.length === 0) {

	        document.getElementById("predictedDemand").textContent =

	            "No previous sales records found for this food.";

	        return;

	    }

	    let totalSold = 0;

	    foodRecords.forEach(function(record) {

	        totalSold += record.sold;

	    });

	    const averageDemand = Math.round(

	        totalSold / foodRecords.length

	    );

	    document.getElementById("predictedDemand").textContent =

	        "Estimated Demand for " + foodName + ": " +

	        averageDemand + " plates";

	});

const saveButton = document.getElementById("saveFoodButton");
let editingRecordName = null;
function updateDashboard() {

    let records = JSON.parse(
        localStorage.getItem("foodRecords") || "[]"
    );

    const dateInput = document.getElementById("dashboardDate");

    const selectedDate = dateInput ? dateInput.value : "";

    if (selectedDate) {
        records = records.filter(function(record) {
            return record.date === selectedDate;
        });
    }

    let preparedTotal = 0;
    let soldTotal = 0;
    let wastedTotal = 0;

    records.forEach(function(record) {
        preparedTotal += Number(record.prepared) || 0;
        soldTotal += Number(record.sold) || 0;
        wastedTotal += Number(record.wasted) || 0;
    });

    document.getElementById("totalPrepared").textContent = preparedTotal;
    document.getElementById("totalSold").textContent = soldTotal;
    document.getElementById("totalWasted").textContent = wastedTotal;

    let percentage = preparedTotal > 0
        ? (wastedTotal / preparedTotal) * 100
        : 0;

    document.getElementById("totalPercentage").textContent =
        percentage.toFixed(1) + "%";

    // UPDATE DASHBOARD CHARTS
    updateDashboardCharts(
        preparedTotal,
        soldTotal,
        wastedTotal
    );
}
	function updateDashboardCharts(prepared, sold, wasted) {

	    // PREPARED VS SOLD CHART
	    const chart1 = document.getElementById("preparedSoldChart");

	    if (chart1) {
	        const ctx1 = chart1.getContext("2d");

	        chart1.width = chart1.clientWidth;
	        chart1.height = 250;

	        ctx1.clearRect(0, 0, chart1.width, chart1.height);

	        const maxValue = Math.max(prepared, sold, 1);
	        const barWidth = 60;

	        const values = [
	            { label: "Prepared", value: prepared, color: "#3498db" },
	            { label: "Sold", value: sold, color: "#2ecc71" }
	        ];

	        values.forEach(function(item, index) {

	            const barHeight = (item.value / maxValue) * 170;
	            const x = 70 + index * 130;
	            const y = 200 - barHeight;

	            ctx1.fillStyle = item.color;
	            ctx1.fillRect(x, y, barWidth, barHeight);

	            ctx1.fillStyle = "#333";
	            ctx1.textAlign = "center";
	            ctx1.fillText(item.value, x + 30, y - 8);
	            ctx1.fillText(item.label, x + 30, 225);

	        });
	    }

	    // FOOD WASTE ANALYSIS CHART
	    const chart2 = document.getElementById("foodWasteChart");

	    if (chart2) {
	        const ctx2 = chart2.getContext("2d");

	        chart2.width = chart2.clientWidth;
	        chart2.height = 250;

	        ctx2.clearRect(0, 0, chart2.width, chart2.height);

	        const maxValue = Math.max(sold, wasted, 1);

	        const values = [
	            { label: "Sold", value: sold, color: "#2ecc71" },
	            { label: "Wasted", value: wasted, color: "#e74c3c" }
	        ];

	        values.forEach(function(item, index) {

	            const barHeight = (item.value / maxValue) * 170;
	            const x = 70 + index * 130;
	            const y = 200 - barHeight;

	            ctx2.fillStyle = item.color;
	            ctx2.fillRect(x, y, 60, barHeight);

	            ctx2.fillStyle = "#333";
	            ctx2.textAlign = "center";
	            ctx2.fillText(item.value, x + 30, y - 8);
	            ctx2.fillText(item.label, x + 30, 225);

	        });
	    }
	}

	saveButton.addEventListener("click", function () {

	    const name = document.getElementById("foodName").value.trim();

	    const date = document.getElementById("foodDate").value;

	    const prepared = Number(document.getElementById("foodPrepared").value);

	    const sold = Number(document.getElementById("foodSold").value);

	    if (!name || !date ||
	        document.getElementById("foodPrepared").value === "" ||
	        document.getElementById("foodSold").value === "" ||
	        !Number.isInteger(prepared) ||
	        !Number.isInteger(sold) ||
	        prepared <= 0 ||
	        sold < 0 ||
	        sold > prepared) {

	        alert("Please enter valid food details!");

	        return;
	    }

	    const wasted = prepared - sold;

	    const record = {
	        name: name,
	        date: date,
	        prepared: prepared,
	        sold: sold,
	        wasted: wasted
	    };

	    let records = JSON.parse(
	        localStorage.getItem("foodRecords") || "[]"
	    );

	    if (editingRecordName !== null) {

	        const index = records.findIndex(function(item) {
	            return item.name === editingRecordName;
	        });

	        if (index !== -1) {
	            records[index] = record;
	        }

	        editingRecordName = null;

	        alert("Food Details Updated Successfully!");

	    } else {

	        records.push(record);

	        alert(
	            "Food Details Saved Successfully!\n" +
	            "Food: " + name +
	            "\nWasted Plates: " + wasted
	        );
	    }

	    localStorage.setItem(
	        "foodRecords",
	        JSON.stringify(records)
	    );

	    updateDashboard();
	    updateRecordsTable();
	    updateWasteTable();
	    updateReports();

	    document.getElementById("foodForm").reset();

	});

	updateDashboard();

	updateRecordsTable();

	updateWasteTable();

	updateReports();

	const saveSettingsButton = document.getElementById("saveSettings");

	saveSettingsButton.addEventListener("click", function() {

	    const dashboardName = document.getElementById("dashboardName").value.trim();

	    const foodCategory = document.getElementById("foodCategory").value;

	    if (!dashboardName) {

	        alert("Please enter a dashboard name!");

	        return;

	    }

	    const settings = {

	        dashboardName: dashboardName,

	        foodCategory: foodCategory

	    };

	    localStorage.setItem("foodSettings", JSON.stringify(settings));

	    document.getElementById("settingsMessage").textContent =

	        "Settings saved successfully!";

	});

	const savedSettings = JSON.parse(

	    localStorage.getItem("foodSettings") || "null"

	);

	if (savedSettings) {

	    document.getElementById("dashboardName").value =

	        savedSettings.dashboardName;

	    document.getElementById("foodCategory").value =

	        savedSettings.foodCategory;

	}

});