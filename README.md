# Kitchen Order Queue Simulator

**Student ID:** 525K0012  
**Topic:** Kitchen Order Queue  
**Course:** Operating Systems – Resource Contention and Synchronization

## 1. Project Overview

The Kitchen Order Queue Simulator is an interactive web application that demonstrates how requests are managed when they compete for limited shared resources.

Customer orders are placed in a queue and wait to be processed by a kitchen. The counter has limited capacity, and the kitchen can process only one order at a time. The application follows **First In, First Out (FIFO)** scheduling: the oldest waiting order is processed first.

## 2. Learning Objectives

This project demonstrates these Operating Systems concepts:

- **Resource contention:** Multiple orders compete for limited counter and kitchen capacity.
- **Waiting queue:** Orders wait when the counter is full or the kitchen is busy.
- **FIFO scheduling:** Orders are handled in the order they arrive.
- **Resource allocation:** The kitchen is assigned to one order when processing begins.
- **Resource release:** The kitchen becomes available after an order is completed.

## 3. Resource Management Rules

| Component | Rule |
|---|---|
| Order counter | Holds a maximum of 3 waiting orders |
| Overflow queue | Stores additional orders when the counter is full |
| Kitchen | Processes only 1 order at a time |
| Processing duration | 5 seconds per order |
| Scheduling policy | FIFO (First In, First Out) |

When an order is placed:
1. If the counter has space, the order is added to the counter.
2. If the counter is full, the order is added to the overflow queue.
3. When processing starts, the oldest order on the counter enters the kitchen.
4. When processing finishes, the kitchen resource is released.
5. If space is available, the oldest order in the overflow queue moves to the counter.

## 4. Features

- Place new orders.
- Display orders waiting on the counter.
- Display orders in the overflow queue.
- Process one order at a time in the kitchen.
- Automatically complete an order after 5 seconds.
- Finish the current order immediately using **Finish Now**.
- Display created and completed order counts.
- Display the number of orders in the overflow queue.
- Record events in the activity history.
- Restart the simulation.

## 5. Technologies Used

- **HTML** – application structure.
- **CSS** – layout and visual styling.
- **JavaScript** – queue management, processing logic, timers, and interface updates.

The application runs in a modern web browser and does not require a backend server or database.

## 6. How to Run

1. Download or clone this project.
2. Locate `kitchen_order_queue_simulator.html`.
3. Open the HTML file in a modern browser such as Google Chrome, Microsoft Edge, or Firefox.
4. Use the buttons to place and process orders.

For GitHub Pages deployment, rename the HTML file to `index.html` and place it in the root of the repository.

## 7. How to Test

1. Click **Place Order** three times. Orders #1, #2, and #3 should appear on the counter.
2. Click **Place Order** once more. Order #4 should enter the overflow queue because the counter is full.
3. Click **Process Next Order**. Order #1 should enter the kitchen.
4. While Order #1 is processing, place another order. It should wait according to the available counter capacity.
5. Wait for processing to finish. Order #1 should be completed and the kitchen should become available.
6. The oldest order in the overflow queue should move onto the counter when space is available.
7. Continue processing orders and check that they are handled in FIFO order.
8. Click **Restart** and verify that the queues, counters, and kitchen return to their initial states.

## 8. Expected Result

The simulator should ensure that:

- The counter never contains more than 3 waiting orders.
- The kitchen never processes more than 1 order at a time.
- Orders are moved and processed in FIFO order.
- Completed orders release the kitchen resource.
- Additional orders wait rather than exceeding the counter capacity.

## 9. Project Information

| Item | Details |
|---|---|
| Project | Kitchen Order Queue Simulator |
| Student ID | 525K0012 |
| Assignment topic | Kitchen Order Queue |
| Main concept | Resource contention and FIFO scheduling |
| Main file | `kitchen_order_queue_simulator.html` |

---

*Created as an Operating Systems assignment on Resource Contention and Synchronization.*
