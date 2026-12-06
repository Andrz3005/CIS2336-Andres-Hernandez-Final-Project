// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
    const container = document.getElementById("bookings-list");

    const bookings = await getBookings();

    container.innerHTML = "";

    if (bookings.length === 0) {
        container.textContent = "No bookings available.";
        return;
    }

    for (const booking of bookings) {
        const room = await getRoomById(booking.roomId);

        const item = document.createElement("div");
        item.className = "booking-item";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = room ? room.name : booking.roomId;

        details.appendChild(heading);

        const information = [
            `Club: ${booking.clubName}`,
            `Date: ${booking.date}`,
            `Time: ${booking.startTime} - ${booking.endTime}`,
            `Purpose: ${booking.purpose}`
        ];

        information.forEach((text) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            details.appendChild(paragraph);
        });

        const button = document.createElement("button");

        button.textContent = "Cancel";
        button.dataset.id = booking.id;

        button.addEventListener("click", () => {
            handleCancelClick(booking.id);
        });

        item.appendChild(details);
        item.appendChild(button);

        container.appendChild(item);
    }
    // TODO:
  // 1. Call getBookings() from api.js
  // 2. If there are no bookings, show a friendly message
  // 3. Otherwise, build one .booking-item div per booking, each with:
  //    - room name / id, club name, date, start-end time, purpose
  //    - a "Cancel" button with a data-id attribute set to the booking id
  // 4. Set container.innerHTML to the joined HTML
  // 5. Attach click listeners to each "Cancel" button that call
  //    handleCancelClick(bookingId)
}

async function handleCancelClick(bookingId) {
    await deleteBooking(bookingId);

    await renderBookings();
    // TODO:
  // 1. Call deleteBooking(bookingId) from api.js
  // 2. Re-render the bookings list (call renderBookings() again)
}

document.addEventListener("DOMContentLoaded", renderBookings);
