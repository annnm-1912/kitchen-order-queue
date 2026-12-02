
const CAPACITY = 3;
const PROCESSING_TIME = 5000;

let nextId = 1;
let created = 0;
let completed = 0;

let counter = [];
let overflow = [];
let active = null;
let timer = null;

const $ = id => document.getElementById(id);

// Add an activity to the history
function log(message) {
    const history = $("history");

    if (history.textContent === "No activity yet.") {
        history.textContent = "";
    }

    const line = document.createElement("div");

    line.textContent =
        new Date().toLocaleTimeString() + " — " + message;

    history.prepend(line);
}

// Display a status message
function setMessage(message) {
    $("message").textContent = message;
}

// Create an order element
function createOrderElement(order, className, status) {
    const div = document.createElement("div");
    div.className = "slot " + className;

    const name = document.createElement("strong");
    name.textContent = "Order #" + order.id;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = status;

    div.append(name, tag);

    return div;
}

// Display a queue
function renderList(target, items, emptyText, className, status) {
    const root = $(target);

    root.replaceChildren();

    if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "slot empty";
        empty.textContent = emptyText;
        root.append(empty);
        return;
    }

    items.forEach(order => {
        root.append(
            createOrderElement(order, className, status)
        );
    });
}

// Update the entire interface
function render() {
    renderList(
        "counter",
        counter,
        "Counter is empty",
        "waiting",
        "Waiting on counter"
    );

    renderList(
        "overflow",
        overflow,
        "No overflow orders",
        "waiting",
        "Waiting for space"
    );

    renderList(
        "kitchen",
        active ? [active] : [],
        "No order being processed",
        "active",
        "Processing"
    );

    $("created").textContent = created;
    $("completed").textContent = completed;
    $("outsideCount").textContent = overflow.length;

    $("processBtn").disabled =
        active !== null || counter.length === 0;

    $("finishBtn").disabled = active === null;

    $("kitchenStatus").textContent = active
        ? "Kitchen is BUSY. Resource is occupied."
        : "Kitchen is AVAILABLE. Resource is released.";
}

// Place a new order
function placeOrder() {
    const order = { id: nextId++ };

    created++;

    if (counter.length < CAPACITY) {
        counter.push(order);

        setMessage(
            "Order #" + order.id + " placed on the counter."
        );

        log("Order #" + order.id + " joined the counter.");
    } else {
        overflow.push(order);

        setMessage(
            "Counter is full. Order #" +
            order.id + " must wait in the overflow queue."
        );

        log(
            "Order #" + order.id +
            " is waiting because the counter is full."
        );
    }

    render();
}

// Move waiting orders into available counter spaces
function moveOverflowToCounter() {
    while (
        counter.length < CAPACITY &&
        overflow.length > 0
    ) {
        const next = overflow.shift();

        counter.push(next);

        log(
            "Order #" + next.id +
            " moved from overflow to the counter."
        );
    }
}

// Finish the active order and release the kitchen
function releaseResource() {
    if (active === null) return;

    const finished = active;

    active = null;

    if (timer !== null) {
        clearTimeout(timer);
    }

    timer = null;

    completed++;

    log(
        "Order #" + finished.id +
        " finished. Kitchen resource released."
    );

    moveOverflowToCounter();

    setMessage(
        "Order #" + finished.id +
        " completed. The kitchen is now available."
    );

    render();
}

// Process the oldest order first (FIFO)
function processNext() {
    if (active !== null || counter.length === 0) {
        return;
    }

    active = counter.shift();

    log(
        "Order #" + active.id +
        " entered the kitchen. Resource acquired."
    );

    setMessage(
        "Processing Order #" + active.id +
        ". You can place more orders while the kitchen is busy."
    );

    render();

    timer = setTimeout(
        releaseResource,
        PROCESSING_TIME
    );
}

// Finish the current order immediately
function finishNow() {
    if (active !== null) {
        releaseResource();
    }
}

// Restart the simulation
function restart() {
    if (timer !== null) {
        clearTimeout(timer);
    }

    timer = null;

    nextId = 1;
    created = 0;
    completed = 0;

    counter = [];
    overflow = [];
    active = null;

    $("history").textContent = "No activity yet.";

    setMessage(
        "Simulation restarted. All queues are empty."
    );

    render();
}

// Connect buttons to their functions
$("addBtn").addEventListener("click", placeOrder);

$("processBtn").addEventListener("click", processNext);

$("finishBtn").addEventListener("click", finishNow);

$("resetBtn").addEventListener("click", restart);

// Initialize the application
render();
