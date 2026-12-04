var tips = [
  "Brush for two full minutes, twice a day.",
  "Replace your toothbrush every three months.",
  "Floss once a day to clean between your teeth."
];

function showTip() {
  var number = Math.floor(Math.random() * tips.length);
  document.querySelector("#tipText").textContent = tips[number];
}

var tipButton = document.querySelector("#newTip");
if (tipButton) {
  tipButton.addEventListener("click", showTip);
}

var questions = document.querySelectorAll(".faq .q");
for (var i = 0; i < questions.length; i++) {
  questions[i].addEventListener("click", function () {
    var isOpen = this.classList.toggle("open");
    this.setAttribute("aria-expanded", isOpen);
  });
}

var enquiry = document.querySelector("#enquiry");
if (enquiry) {
  enquiry.addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector("#formMsg").textContent =
      "Thank you. This example form does not send an enquiry.";
  });
}
