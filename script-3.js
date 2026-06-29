const roles = [
"Future Web Developer",
"BSITWMA Student",
];

let role = 0;
let letter = 0;
let deleting = false;

const typing =
document.getElementById("typing");

function typingEffect() {

if (!typing) return;

const current =
roles[role];

if (!deleting) {

typing.textContent =
current.substring(
0,
letter
);

letter++;

if (
letter >
current.length
) {

deleting = true;

setTimeout(
typingEffect,
1200
);

return;

}

} else {

typing.textContent =
current.substring(
0,
letter
);

letter--;

if (
letter < 0
) {

deleting = false;

role =
(role + 1)
%
roles.length;

letter = 0;

}

}

setTimeout(
typingEffect,
120
);

}

function showFormMessage(message, isError = false) {
  const formMessage = document.getElementById("formMessage");
  if (!formMessage) return;
  formMessage.textContent = message;
  formMessage.classList.toggle("error", isError);
  formMessage.classList.toggle("success", !isError);
}

window.addEventListener(

"load",

function () {

typingEffect();

const themeBtn =
document.getElementById(
"themeBtn"
);

if (themeBtn) {

themeBtn.addEventListener(

"click",

function () {

document.body.classList.toggle(
"dark"
);

themeBtn.textContent =

document.body.classList.contains(
"dark"
)

? "☀️"

: "🌙";

}

);

}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = contactForm.elements["name"].value.trim();
    const email = contactForm.elements["email"].value.trim();
    const message = contactForm.elements["message"].value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      showFormMessage("Please fill in all fields before sending.", true);
      return;
    }

    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", true);
      return;
    }

    showFormMessage("Sending your message...", false);

    setTimeout(function () {
      window.location.href = "email.html";
    }, 700);
  });
}

}
);