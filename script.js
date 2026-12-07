
/* =========================================
   NEXORA SAAS ANALYTICS DASHBOARD
   Main JavaScript
========================================= */


/* =========================================
   1. INITIAL DATA
========================================= */

const dashboardData = {
    7: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        revenue: [4200, 5800, 4900, 7200, 6500, 8900, 9500],
        total: "$42,580",
        users: "6,840",
        active: "5,245",
        conversion: "5.92%"
    },

    30: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                 "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        revenue: [4500, 6200, 5800, 8500, 7200, 9800,
                  8700, 11200, 9500, 12800, 11500, 14500],
        total: "$84,254",
        users: "24,580",
        active: "18,245",
        conversion: "6.84%"
    },

    90: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                 "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        revenue: [8500, 9200, 10500, 9800, 12500, 11800,
                  14200, 13500, 15800, 14900, 17500, 19200],
        total: "$248,650",
        users: "72,450",
        active: "54,820",
        conversion: "7.12%"
    }
};


/* =========================================
   2. HELPER FUNCTIONS
========================================= */

function showToast(message) {

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}


function formatNumber(number) {
    return Number(number).toLocaleString("en-US");
}


/* =========================================
   3. REVENUE ANALYTICS CHART
========================================= */

const revenueCanvas = document.getElementById("revenueChart");

const revenueContext = revenueCanvas.getContext("2d");

const revenueGradient = revenueContext.createLinearGradient(0, 0, 0, 260);

revenueGradient.addColorStop(0, "rgba(117, 100, 235, 0.24)");
revenueGradient.addColorStop(1, "rgba(117, 100, 235, 0.00)");


const revenueChart = new Chart(revenueCanvas, {

    type: "line",

    data: {

        labels: dashboardData[30].labels,

        datasets: [{

            label: "Revenue",

            data: dashboardData[30].revenue,

            borderColor: "#7564eb",

            backgroundColor: revenueGradient,

            borderWidth: 3,

            fill: true,

            tension: 0.4,

            pointRadius: 3,

            pointHoverRadius: 7,

            pointBackgroundColor: "#7564eb",

            pointBorderColor: "#ffffff",

            pointBorderWidth: 2

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {
            intersect: false,
            mode: "index"
        },

        animation: {
            duration: 1000,
            easing: "easeOutQuart"
        },

        plugins: {

            legend: {
                display: false
            },

            tooltip: {

                backgroundColor: "#10182b",

                titleColor: "#ffffff",

                bodyColor: "#ffffff",

                padding: 12,

                cornerRadius: 8,

                callbacks: {

                    label: function(context) {

                        return " Revenue: $" +
                            formatNumber(context.parsed.y);

                    }

                }

            }

        },

        scales: {

            x: {

                grid: {
                    display: false
                },

                ticks: {
                    color: "#9299aa",
                    font: {
                        size: 10
                    }
                },

                border: {
                    display: false
                }

            },

            y: {

                beginAtZero: true,

                grid: {
                    color: "#f0f1f5"
                },

                ticks: {

                    color: "#9299aa",

                    font: {
                        size: 10
                    },

                    callback: function(value) {

                        return "$" + (value / 1000) + "k";

                    }

                },

                border: {
                    display: false
                }

            }

        }

    }

});


/* =========================================
   4. USER GROWTH CHART
========================================= */

const userCanvas = document.getElementById("userChart");

const userChart = new Chart(userCanvas, {

    type: "doughnut",

    data: {

        labels: ["New Users", "Returning Users"],

        datasets: [{

            data: [65, 35],

            backgroundColor: [
                "#7564eb",
                "#45a1ed"
            ],

            borderWidth: 0,

            hoverOffset: 8

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: "76%",

        animation: {
            animateRotate: true,
            duration: 1200
        },

        plugins: {

            legend: {
                display: false
            },

            tooltip: {

                backgroundColor: "#10182b",

                padding: 12,

                callbacks: {

                    label: function(context) {

                        return context.label + ": " +
                            context.parsed + "%";

                    }

                }

            }

        }

    }

});


/* =========================================
   5. DATE FILTER
========================================= */

const dateFilter = document.getElementById("dateFilter");

dateFilter.addEventListener("change", function() {

    const selectedPeriod = this.value;

    const data = dashboardData[selectedPeriod];

    if (!data) return;


    // Update Revenue Chart

    revenueChart.data.labels = data.labels;

    revenueChart.data.datasets[0].data = data.revenue;

    revenueChart.update();


    // Update KPI Cards

    document.getElementById("revenueValue").textContent = data.total;

    document.getElementById("usersValue").textContent = data.users;

    document.getElementById("activeValue").textContent = data.active;

    document.getElementById("conversionValue").textContent = data.conversion;

    document.getElementById("chartRevenue").textContent = data.total;


    showToast("Dashboard updated successfully!");

});


/* =========================================
   6. GLOBAL SEARCH
========================================= */

const searchBtn = document.getElementById("searchBtn");

const searchPanel = document.getElementById("searchPanel");

const globalSearch = document.getElementById("globalSearch");

const searchResults = document.getElementById("searchResults");


searchBtn.addEventListener("click", function() {

    const isOpen = searchPanel.classList.toggle("show");

    notificationPanel.classList.remove("show");

    if (isOpen) {

        setTimeout(() => globalSearch.focus(), 100);

    }

});


globalSearch.addEventListener("input", function() {

    const query = this.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (!query) {

        searchResults.innerHTML =
            '<div class="search-empty">Start typing to search records</div>';

        return;

    }


    const rows = document.querySelectorAll("#transactionBody tr");

    let count = 0;


    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        if (text.includes(query)) {

            count++;

            const result = document.createElement("div");

            result.className = "search-result";

            const customer = row.cells[0].textContent.trim();

            const transaction = row.cells[1].textContent.trim();

            result.innerHTML = `
                <strong>${customer}</strong>
                <span>${transaction} · ${row.cells[3].textContent}</span>
            `;

            result.addEventListener("click", function() {

                searchPanel.classList.remove("show");

                row.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                row.style.background = "#eeeaff";

                setTimeout(() => {
                    row.style.background = "";
                }, 1800);

            });

            searchResults.appendChild(result);

        }

    });


    if (count === 0) {

        searchResults.innerHTML =
            '<div class="search-empty">No matching transactions found.</div>';

    }

});


/* =========================================
   7. NOTIFICATION CENTER
========================================= */

const notificationBtn =
    document.getElementById("notificationBtn");

const notificationPanel =
    document.getElementById("notificationPanel");

const notificationBadge =
    document.getElementById("notificationBadge");

const notificationCount =
    document.getElementById("notificationCount");

const markAllRead =
    document.getElementById("markAllRead");


notificationBtn.addEventListener("click", function() {

    notificationPanel.classList.toggle("show");

    searchPanel.classList.remove("show");

});


function updateNotificationCount() {

    const unreadItems = document.querySelectorAll(
        ".notification-item.unread"
    );

    const count = unreadItems.length;

    notificationBadge.textContent = count;

    notificationBadge.style.display =
        count === 0 ? "none" : "grid";

    notificationCount.textContent =
        count + " unread messages";

    markAllRead.textContent =
        count === 0 ? "All read" : "Mark all read";

}


markAllRead.addEventListener("click", function() {

    const notifications = document.querySelectorAll(
        ".notification-item"
    );

    notifications.forEach(item => {

        item.classList.remove("unread");

        item.classList.add("read");

    });

    updateNotificationCount();

    showToast("All notifications marked as read!");

});


updateNotificationCount();


/* =========================================
   8. CLOSE DROPDOWNS OUTSIDE CLICK
========================================= */

document.addEventListener("click", function(event) {

    if (!event.target.closest(".action-wrapper")) {

        searchPanel.classList.remove("show");

        notificationPanel.classList.remove("show");

    }

});


/* =========================================
   9. TRANSACTION SEARCH
========================================= */

const tableSearch = document.getElementById("tableSearch");

const statusFilter = document.getElementById("statusFilter");

const transactionRows = document.querySelectorAll(
    "#transactionBody tr"
);

const noTableResults = document.getElementById("noTableResults");


function filterTransactions() {

    const query = tableSearch.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value.toLowerCase();

    let visibleCount = 0;


    transactionRows.forEach(row => {

        const rowText = row.textContent.toLowerCase();

        const statusText = row.cells[4].textContent.toLowerCase().trim();

        const matchesSearch = rowText.includes(query);

        const matchesStatus =
            selectedStatus === "all" ||
            statusText === selectedStatus;

        const shouldShow = matchesSearch && matchesStatus;

        row.style.display = shouldShow ? "" : "none";

        if (shouldShow) visibleCount++;

    });


    noTableResults.style.display =
        visibleCount === 0 ? "block" : "none";

}


tableSearch.addEventListener("input", filterTransactions);

statusFilter.addEventListener("change", filterTransactions);


/* =========================================
   10. EXPORT REPORT TO CSV
========================================= */

const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", function() {

    const headers = [
        "Customer",
        "Transaction ID",
        "Date",
        "Amount",
        "Status"
    ];

    const csvRows = [headers.join(",")];


    transactionRows.forEach(row => {

        const values = [];

        for (let i = 0; i < 5; i++) {

            let value = row.cells[i].textContent.trim();

            value = '"' + value.replace(/"/g, '""') + '"';

            values.push(value);

        }

        csvRows.push(values.join(","));

    });


    const csvContent = csvRows.join("\n");

    const blob = new Blob(
        [csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "NEXORA-Transactions-Report.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showToast("CSV report exported successfully!");

});


/* =========================================
   11. SIDEBAR NAVIGATION
========================================= */

const navLinks = document.querySelectorAll(".nav-link");

const pageTitle = document.getElementById("pageTitle");

const pageSubtitle = document.getElementById("pageSubtitle");

const breadcrumbName = document.getElementById("breadcrumbName");


const pageDetails = {

    overview: {
        title: "Dashboard Overview",
        subtitle: "Welcome back! Here's what's happening with your business."
    },

    analytics: {
        title: "Analytics",
        subtitle: "Explore your business performance and growth."
    },

    customers: {
        title: "Customers",
        subtitle: "Manage and understand your customer base."
    },

    transactions: {
        title: "Transactions",
        subtitle: "Monitor your latest customer payments."
    },

    products: {
        title: "Products",
        subtitle: "Explore your product performance."
    },

    settings: {
        title: "Settings",
        subtitle: "Manage your workspace preferences."
    },

    help: {
        title: "Help Center",
        subtitle: "Find assistance for your dashboard."
    }

};


navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const page = this.dataset.page;

        const details = pageDetails[page];

        if (details) {

            pageTitle.textContent = details.title;

            pageSubtitle.textContent = details.subtitle;

            breadcrumbName.textContent = details.title;

        }

        if (page === "transactions") {

            document.getElementById("transactions").scrollIntoView({
                behavior: "smooth"
            });

        } else {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   12. VIEW ALL TRANSACTIONS
========================================= */

document.getElementById("viewAllBtn").addEventListener(
    "click",
    function() {

        document.getElementById("transactions").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        showToast("Showing recent transactions");

    }
);


/* =========================================
   13. UPGRADE BUTTON
========================================= */

document.getElementById("upgradeBtn").addEventListener(
    "click",
    function() {

        showToast("Upgrade plans coming soon!");

    }
);


/* =========================================
   14. PROFILE BUTTON
========================================= */

document.getElementById("profileBtn").addEventListener(
    "click",
    function() {

        showToast("Administrator: Shreeyash Patil");

    }
);


/* =========================================
   15. CHART MENU BUTTON
========================================= */

document.getElementById("chartMoreBtn").addEventListener(
    "click",
    function() {

        showToast("Revenue analytics chart is active.");

    }
);


/* =========================================
   16. ROW ACTION BUTTONS
========================================= */

document.querySelectorAll(".row-action").forEach(button => {

    button.addEventListener("click", function() {

        const row = this.closest("tr");

        const customer = row.cells[0].textContent.trim();

        showToast("Transaction: " + customer);

    });

});


/* =========================================
   17. INITIALIZE LUCIDE ICONS
========================================= */

if (window.lucide) {

    lucide.createIcons();

}


/* =========================================
   18. DASHBOARD READY
========================================= */

console.log("--------------------------------");

console.log("NEXORA ANALYTICS DASHBOARD");

console.log("Revenue Chart: Ready");

console.log("User Growth Chart: Ready");

console.log("Global Search: Ready");

console.log("Notification Center: Ready");

console.log("Transaction Filters: Ready");

console.log("CSV Export: Ready");

console.log("Dashboard Initialized Successfully!");

console.log("--------------------------------");

showToast("NEXORA Dashboard loaded successfully!");
