let person = {
    name: "",
    purpose: "",
    goal: 0,
    deadline: "",
    total: 0,
    history: []
};


// ==============================
// START TRACKER
// ==============================

function startTracker() {

    const name =
        document.getElementById("name").value.trim();

    const purpose =
        document.getElementById("purpose").value.trim();

    const goal =
        parseFloat(
            document.getElementById("goal").value
        );

    const deadline =
        document.getElementById("deadline").value;


    if (!name) {
        alert("Please enter your name 💗");
        return;
    }


    if (!purpose) {
        alert("Please enter what you're saving for 🌷");
        return;
    }


    if (isNaN(goal) || goal <= 0) {
        alert("Please enter a valid savings goal 💰");
        return;
    }


    if (!deadline) {
        alert("Please select your target date 📅");
        return;
    }


    person = {
        name: name,
        purpose: purpose,
        goal: goal,
        deadline: deadline,
        total: 0,
        history: []
    };


    saveData();

    showTracker();

    updateTracker();
}


// ==============================
// SHOW TRACKER
// ==============================

function showTracker() {

    document.getElementById("setupCard").style.display =
        "none";

    document.getElementById("trackerCard").style.display =
        "block";

    document.getElementById("displayName").textContent =
        person.name;

    document.getElementById("displayPurpose").textContent =
        person.purpose;

    document.getElementById("displayGoal").textContent =
        formatMoney(person.goal);

    document.getElementById("displayDeadline").textContent =
        formatDate(person.deadline);
}


// ==============================
// ADD SAVINGS
// ==============================

function addSavings() {

    const input =
        document.getElementById("amount");

    const amount =
        parseFloat(input.value);


    if (isNaN(amount) || amount <= 0) {

        alert(
            "Please enter a positive amount 💰"
        );

        return;
    }


    person.total += amount;


    person.history.push({
        amount: amount,
        date: new Date().toLocaleString()
    });


    input.value = "";


    saveData();

    updateTracker();
}


// ==============================
// UPDATE TRACKER
// ==============================

function updateTracker() {

    let remaining =
        person.goal - person.total;


    if (remaining < 0) {
        remaining = 0;
    }


    let progress = 0;


    if (person.goal > 0) {

        progress =
            (person.total / person.goal) * 100;
    }


    const progressBar =
        Math.min(progress, 100);


    let status;


    if (person.total <= 0) {

        status =
            "Start saving and every coin will count! 💗";

    } else if (
        person.total >= person.goal
    ) {

        status =
            "🎉 Goal reached! I'm so proud of you! 💗";

    } else if (progress >= 75) {

        status =
            "🔥 You're almost there! Keep going!";

    } else if (progress >= 50) {

        status =
            "✨ More than halfway! You got this!";

    } else {

        status =
            "🌱 Keep saving, every coin counts!";
    }


    document.getElementById("displayBalance").textContent =
        formatMoney(person.total);


    document.getElementById("displayRemaining").textContent =
        formatMoney(remaining);


    document.getElementById("displayProgress").textContent =
        progress.toFixed(1);


    document.getElementById("progressBar").style.width =
        progressBar + "%";


    document.getElementById("displayStatus").textContent =
        status;


    updateHistory();
}


// ==============================
// HISTORY
// ==============================

function updateHistory() {

    const list =
        document.getElementById("historyList");

    const count =
        document.getElementById("savingCount");


    count.textContent =
        `${person.history.length} ${person.history.length === 1
            ? "entry"
            : "entries"
        }`;


    if (person.history.length === 0) {

        list.innerHTML = `
            <p class="empty">
                No savings yet.
                Start your journey! 🌱
            </p>
        `;

        return;
    }


    list.innerHTML = "";


    person.history
        .slice()
        .reverse()
        .forEach((item, reversedIndex) => {

            const actualIndex =
                person.history.length -
                1 -
                reversedIndex;


            const div =
                document.createElement("div");

            div.className =
                "history-item";


            div.innerHTML = `

                <div class="history-left">

                    <span class="history-amount">
                        + ₱${formatMoney(item.amount)}
                    </span>

                    <span class="history-date">
                        ${item.date}
                    </span>

                </div>

                <button
                    class="delete-button"
                    onclick="deleteSaving(${actualIndex})"
                >
                    Delete
                </button>

            `;


            list.appendChild(div);
        });
}


// ==============================
// DELETE SAVING
// ==============================

function deleteSaving(index) {

    const item =
        person.history[index];


    const confirmed =
        confirm(
            `Delete ₱${formatMoney(item.amount)} savings?`
        );


    if (!confirmed) {
        return;
    }


    person.total -= item.amount;


    if (person.total < 0) {
        person.total = 0;
    }


    person.history.splice(index, 1);


    saveData();

    updateTracker();
}


// ==============================
// RESET TRACKER
// ==============================

function resetTracker() {

    const confirmed =
        confirm(
            "Are you sure you want to reset your savings tracker? 💔"
        );


    if (!confirmed) {
        return;
    }


    localStorage.removeItem(
        "mySavingsTracker"
    );


    location.reload();
}


// ==============================
// SAVE DATA
// ==============================

function saveData() {

    localStorage.setItem(
        "mySavingsTracker",
        JSON.stringify(person)
    );
}


// ==============================
// LOAD DATA
// ==============================

function loadData() {

    const saved =
        localStorage.getItem(
            "mySavingsTracker"
        );


    if (!saved) {
        return;
    }


    try {

        person =
            JSON.parse(saved);


        if (!person.history) {
            person.history = [];
        }


        showTracker();

        updateTracker();

    } catch (error) {

        console.error(
            "Could not load savings data:",
            error
        );

    }
}


// ==============================
// FORMAT MONEY
// ==============================

function formatMoney(amount) {

    return Number(amount).toLocaleString(
        "en-PH",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );
}


// ==============================
// FORMAT DATE
// ==============================

function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-PH",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}


// ==============================
// LOAD WHEN PAGE OPENS
// ==============================

document.addEventListener(
    "DOMContentLoaded",
    loadData
);
