// Visitor Count

const visitorCount = document.getElementById("visitorCount");

let visitors = 1;

visitorCount.textContent = visitors;


// Show Text

const textButton = document.getElementById("textButton");

const displayArea = document.getElementById("displayArea");

textButton.addEventListener("click", function () {

    displayArea.innerHTML =
        "<h3>Hello! This content was added using DOM manipulation.</h3>";

});


// Show Image

const imageButton = document.getElementById("imageButton");

imageButton.addEventListener("click", function () {

    displayArea.innerHTML =
        '<img src="https://www.kluniversity.in/fphotos/actual/7633.jpg" alt="Faculty Image">';

});


// Show Animation

const animationButton =
    document.getElementById("animationButton");

animationButton.addEventListener("click", function () {

    displayArea.innerHTML =
        '<div class="animated-box"></div>';

});


// Toggle Image

const toggleImage =
    document.getElementById("toggleImage");

const toggleImageButton =
    document.getElementById("toggleImageButton");

const image1 =
    "https://www.kluniversity.in/fphotos/actual/7633.jpg";

const image2 =
    "https://www.kluniversity.in/fphotos/actual/6655.jpg";

toggleImageButton.addEventListener("click", function () {

    if (toggleImage.src.includes("7633.jpg")) {

        toggleImage.src = image2;

    } else {

        toggleImage.src = image1;

    }

});


// Counter

const countElement =
    document.getElementById("count");

const incrementButton =
    document.getElementById("incrementButton");

let count = 0;

incrementButton.addEventListener("click", function () {

    count++;

    countElement.textContent = count;

    document.title = "Count: " + count;

});


// Live Text

const textInput =
    document.getElementById("textInput");

const outputText =
    document.getElementById("outputText");

textInput.addEventListener("input", function () {

    outputText.textContent = textInput.value;

});


// Scroll to Animation

const scrollButton =
    document.getElementById("scrollButton");

const animatedSection =
    document.getElementById("animatedSection");

scrollButton.addEventListener("click", function () {

    animatedSection.scrollIntoView({
        behavior: "smooth"
    });

});


// Visibility Detection

const visibilityBox =
    document.getElementById("visibilityBox");

const observer = new IntersectionObserver(
    function (entries) {

        const entry = entries[0];

        if (entry.isIntersecting) {

            visibilityBox.textContent = "Visible";

            visibilityBox.style.background = "green";

        } else {

            visibilityBox.textContent = "Not Visible";

            visibilityBox.style.background = "red";

        }

    },

    {
        threshold: 0.1
    }
);

observer.observe(visibilityBox);