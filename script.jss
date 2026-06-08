let vehicles = [];
let completed = [];

let time = 0;
let id = 1;

function getPriority(type) {
    if (type === "Emergency") return 10;
    if (type === "VIP") return 7;
    return 4;
}

function addVehicle() {

    let vehicle = document.getElementById("vehicle").value;
    let type = document.getElementById("type").value;
    let arrival = parseInt(document.getElementById("arrival").value);
    let burst = parseInt(document.getElementById("burst").value);

    if (!vehicle || isNaN(arrival) || isNaN(burst)) {
        alert("Fill all fields");
        return;
    }

    vehicles.push({
        id: id++,
        vehicle,
        type,
        arrival,
        burst,
        priority: getPriority(type)
    });

    renderQueue();
}

function sortQueue() {
    vehicles.sort((a, b) => {
        if (b.priority === a.priority)
            return a.arrival - b.arrival;
        return b.priority - a.priority;
    });
}

function applyAging() {
    vehicles.forEach(v => {
        if (time - v.arrival > 2)
            v.priority = Math.min(v.priority + 1, 15);
    });
}

function processNext() {

    if (vehicles.length === 0) return;

    sortQueue();

    let index = vehicles.findIndex(v => v.arrival <= time);

    if (index === -1) {
        time = vehicles[0].arrival;
        index = 0;
    }

    let v = vehicles.splice(index, 1)[0];

    let waiting = time - v.arrival;

    time += v.burst;

    let turnaround = time - v.arrival;

    completed.push({ ...v, waiting, turnaround });

    let block = document.createElement("div");
    block.className = "gantt-block";
    block.innerText = `V${v.id}`;
    document.getElementById("gantt").appendChild(block);

    applyAging();

    renderQueue();
    renderCompleted();
}

function runSystem() {

    let interval = setInterval(() => {

        if (vehicles.length === 0) {
            clearInterval(interval);
            return;
        }

        processNext();

    }, 800);
}

function renderQueue() {

    let table = document.getElementById("queueTable");
    table.innerHTML = "";

    vehicles.forEach(v => {
        table.innerHTML += `
        <tr>
            <td>${v.id}</td>
            <td>${v.vehicle}</td>
            <td>${v.type}</td>
            <td>${v.priority}</td>
            <td>${v.arrival}</td>
        </tr>`;
    });
}

function renderCompleted() {

    let table = document.getElementById("completedTable");
    table.innerHTML = "";

    completed.forEach(v => {
        table.innerHTML += `
        <tr>
            <td>${v.id}</td>
            <td>${v.waiting}</td>
            <td>${v.turnaround}</td>
        </tr>`;
    });
}

document.getElementById("addBtn").onclick = addVehicle;
document.getElementById("nextBtn").onclick = processNext;
document.getElementById("runBtn").onclick = runSystem;
