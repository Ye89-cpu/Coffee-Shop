$(document).ready(function () {
    // For burger menu toggle
    $("#burgar-bar").on("click", function () {
        $(".nav-item").toggleClass("show");
    });

    // For slider section
    const $slider = $(".slider");
    let isDragging = false;
    let startX = 0;
    let currentRotation = 0;
    let velocity = 0;
    const rotationSpeed = 1;

    $slider.on("mousedown touchstart", function (e) {
        isDragging = true;
        startX = e.type === "mousedown" ? e.clientX : e.originalEvent.touches[0].clientX;
        $slider.css({ cursor: "grabbing", transition: "none" });
    });

    $(document).on("mouseup touchend", function () {
        if (!isDragging) return;
        isDragging = false;
        $slider.css({ cursor: "grab", transition: "transform 0.3s ease-out" });
        currentRotation += velocity * 10;
        $slider.css("transform", `perspective(1000px) rotateY(${currentRotation}deg)`);
        velocity = 0;
    });

    $(document).on("mousemove touchmove", function (e) {
        if (!isDragging) return;
        const clientX = e.type === "mousemove" ? e.clientX : e.originalEvent.touches[0].clientX;
        const deltaX = clientX - startX;
        startX = clientX;
        velocity = deltaX * 0.05;
        currentRotation += deltaX * 0.2;
        $slider.css("transform", `perspective(1000px) rotateY(${currentRotation}deg)`);
    });

    function autoRotate() {
        if (!isDragging) {
            currentRotation -= rotationSpeed;
            $slider.css("transform", `perspective(1000px) rotateY(${currentRotation}deg)`);
        }
    }
    setInterval(autoRotate, 100);

    // For modal handling
    const isFirstVisit = !sessionStorage.getItem("visited");
    const $welcomeModal = $("#welcomeModal");
    const $closeBtn = $(".close-btn");

    if (isFirstVisit) {
        $welcomeModal.show();
        sessionStorage.setItem("visited", "true");
    }

    $closeBtn.on("click", function () {
        $welcomeModal.hide();
    });

    $(window).on("click", function (event) {
        if ($(event.target).is($welcomeModal)) {
            $welcomeModal.hide();
        }
    });

    $("#emailSignupForm").on("submit", function (event) {
        event.preventDefault();
        const email = $(this).find("input[type='email']").val();
        console.log("Email for discount signup:", email);
        $welcomeModal.hide();
        alert("Thank you for signing up! A discount will be applied to your first purchase.");
    });
});
