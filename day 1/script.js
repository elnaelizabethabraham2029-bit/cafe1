
/* Menu category filtering */

function filterMenu(category) {

    let items = document.querySelectorAll(".menu-card");

    items.forEach(function(item) {

        if (category === "all" ||
            item.dataset.category === category) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });

}


/* Booking form */

let form = document.getElementById("bookingForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("message").innerHTML =
            "Thank you " + name +
            "! Your booking request has been received.";

        form.reset();

    });

}
