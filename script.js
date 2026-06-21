// ===============================
// SWATHI NAIK NUTRITION
// script.js
// ===============================

// Smooth Page Loading

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ===============================
// Navbar Shadow On Scroll
// ===============================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.08)";
    } else {
        navbar.style.boxShadow =
            "0 2px 10px rgba(0,0,0,0.05)";
    }

});

// ===============================
// Program Card Animation
// ===============================

const cards = document.querySelectorAll(
    ".program-card,.plan-card,.testimonial-card,.contact-card"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0px)";
            }

        });

    },
    {
        threshold: 0.2
    }
);

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(30px)";

    card.style.transition =
        "all 0.6s ease";

    observer.observe(card);

});

// ===============================
// Assessment Form
// ===============================

const assessmentForm =
    document.getElementById("assessmentForm");

if (assessmentForm) {

    assessmentForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const name =
                document.getElementById("name").value;

            const age =
                document.getElementById("age").value;

            const height =
                document.getElementById("height").value;

            const weight =
                document.getElementById("weight").value;

            const occupation =
                document.getElementById("occupation").value;

            const location =
                document.getElementById("location").value;

            const language =
                document.getElementById("language").value;

            const hairissue =
                document.getElementById("hairissue").value;

            let message = `Hi Swathi,

Name: ${name}
Age: ${age}
Height: ${height}
Weight: ${weight}
Occupation: ${occupation}
Location: ${location}
Language: ${language}
Hair Issue: ${hairissue}

I would like to enroll in a nutrition plan.`;

            let whatsappURL =
                `https://wa.me/918073733656?text=${encodeURIComponent(message)}`;

            window.open(
                whatsappURL,
                "_blank"
            );

        }
    );

}

// ===============================
// Scroll To Top Button
// ===============================

const scrollBtn =
    document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.id = "scrollTopBtn";

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "100px";
scrollBtn.style.right = "25px";
scrollBtn.style.width = "50px";
scrollBtn.style.height = "50px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#2d6a4f";
scrollBtn.style.color = "white";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===============================
// Enroll Button Alert
// ===============================

const enrollButtons =
document.querySelectorAll(".enroll-btn");

enrollButtons.forEach(button => {

button.addEventListener("click", () => {

console.log("Plan Selected");

});

});

// ===============================
// Console Message
// ===============================

console.log(
"Swathi Naik Nutrition Website Loaded Successfully"
);