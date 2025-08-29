document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            const hash = this.hash;
            document.querySelector(hash).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
document.querySelectorAll('.service').forEach(service => {
    service.addEventListener('mouseover', () => {
        service.style.transform = "scale(1.05)";
        service.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.2)";
    });

    service.addEventListener('mouseout', () => {
        service.style.transform = "scale(1)";
        service.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.1)";
    });
});
