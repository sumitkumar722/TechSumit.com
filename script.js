document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');

    if (!form) {
        console.error("Form with ID 'contactForm' not found!");
        return;
    }

    emailjs.init("jnZOYC4hOASfBwvL8");

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        emailjs.sendForm("service_gtq75mn", "template_pq4yjyi", this)
            .then(() => {
                alert("Message sent successfully!");
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
                alert("Failed to send message. Please try again.");
            });
    });
});