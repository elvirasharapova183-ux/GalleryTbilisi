/* =========================================================
   გალერია თბილისი — main.js (ყველა გვერდისთვის)
   1. ბურგერ მენიუ
   2. ჰედერის გაყინვა სქროლისას
   3. ელემენტების გამოჩენა სქროლისას
   4. „ღიაა / დახურულია“ + დღევანდელი დღე ცხრილში
   5. ათვლა ახალ წლამდე
   6. ფილტრი (მაღაზიები, ამბები)
   7. ვაკანსიის ფორმის ვალიდაცია
   ========================================================= */

document.documentElement.classList.add("js");

/* ---------- 1. ბურგერ მენიუ ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", function () {
  nav.classList.toggle("is-open");
  burger.classList.toggle("is-active");
  document.body.classList.toggle("menu-open");
});

const navLinks = document.querySelectorAll(".nav__link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    document.body.classList.remove("menu-open");
  });
});

/* ---------- 2. ჰედერის გაყინვა ---------- */
const header = document.getElementById("header");
const headerHeight = header.offsetHeight;

window.addEventListener("scroll", function () {
  if (window.scrollY > headerHeight + 40) {
    header.classList.add("is-sticky");
    document.body.style.paddingTop = headerHeight + "px";
  } else {
    header.classList.remove("is-sticky");
    document.body.style.paddingTop = "0px";
  }
});

/* ---------- 3. გამოჩენა სქროლისას ---------- */
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  });
});

revealItems.forEach(function (item) {
  observer.observe(item);
});

/* ---------- 4. ღიაა თუ დახურულია ---------- */
const now = new Date();
const hour = now.getHours(); // 0–23
const today = now.getDay();  // 0 = კვირა, 1 = ორშაბათი ... 6 = შაბათი

const statusBox = document.querySelector(".status");
const statusText = document.querySelector(".status__text");

if (hour >= 10 && hour < 22) {
  statusBox.classList.add("is-open");
  statusText.textContent = "ღიაა 22:00-მდე";
} else {
  statusBox.classList.add("is-closed");
  statusText.textContent = "გაიხსნება 10:00-ზე";
}

// ცხრილში დღევანდელი დღის მონიშვნა (visit.html)
const dayRows = document.querySelectorAll("[data-day]");

dayRows.forEach(function (row) {
  if (Number(row.dataset.day) === today) {
    row.classList.add("is-today");
  }
});

/* ---------- 5. ათვლა ახალ წლამდე ---------- */
const countdown = document.getElementById("countdown");

if (countdown) {
  const newYear = new Date(now.getFullYear() + 1, 0, 1); // 1 იანვარი, 00:00

  const daysEl = countdown.querySelector("[data-cd='days']");
  const hoursEl = countdown.querySelector("[data-cd='hours']");
  const minutesEl = countdown.querySelector("[data-cd='minutes']");
  const secondsEl = countdown.querySelector("[data-cd='seconds']");

  function updateCountdown() {
    const diff = newYear - new Date(); // მილიწამები

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const seconds = Math.floor(diff / 1000) % 60;

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ---------- 6. ფილტრი ---------- */
// ღილაკს აქვს data-filter, ბარათს — data-cat. თუ ემთხვევა, ბარათი ჩანს.
const filterButtons = document.querySelectorAll(".filter__btn");
const filterItems = document.querySelectorAll("[data-cat]");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.filter;

    // აქტიური ღილაკის მონიშვნა
    filterButtons.forEach(function (b) {
      b.classList.remove("is-active");
    });
    button.classList.add("is-active");

    // ბარათების ჩვენება / დამალვა
    filterItems.forEach(function (item) {
      if (category === "all" || item.dataset.cat === category) {
        item.classList.remove("is-hidden");
      } else {
        item.classList.add("is-hidden");
      }
    });
  });
});

/* ---------- ფავორიტები ---------- */
// გულზე დაჭერა რთავს და თიშავს is-active კლასს
const favButtons = document.querySelectorAll(".fav");

favButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    button.classList.toggle("is-active");
  });
});

/* ---------- 7. ვაკანსიის ფორმა ---------- */
const form = document.getElementById("apply-form");

function showError(input, message) {
  input.parentElement.classList.add("has-error");
  input.parentElement.querySelector(".field__error").textContent = message;
}

function clearError(input) {
  input.parentElement.classList.remove("has-error");
  input.parentElement.querySelector(".field__error").textContent = "";
}

if (form) {
  const nameInput = document.getElementById("a-name");
  const phoneInput = document.getElementById("a-phone");
  const positionSelect = document.getElementById("a-position");
  const status = form.querySelector(".form__status");

  // „შეავსე“ ღილაკი ცხრილში — ფორმაში პოზიციას თავად ირჩევს
  const jobButtons = document.querySelectorAll("[data-job]");

  jobButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      positionSelect.value = button.dataset.job;
      form.scrollIntoView({ behavior: "smooth" });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    // სახელი: მინიმუმ 2 სიმბოლო
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, "მინიმუმ 2 სიმბოლო");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // ტელეფონი: მხოლოდ ციფრები (გამოტოვებების გარეშე), 9 ციფრი, იწყება 5-ით
    const phone = phoneInput.value.replaceAll(" ", "");

    if (phone.length !== 9 || phone[0] !== "5" || isNaN(phone)) {
      showError(phoneInput, "მაგ: 555 12 34 56");
      isValid = false;
    } else {
      clearError(phoneInput);
    }

    // პოზიცია: არჩეული უნდა იყოს
    if (positionSelect.value === "") {
      showError(positionSelect, "აირჩიე პოზიცია");
      isValid = false;
    } else {
      clearError(positionSelect);
    }

    if (isValid) {
      status.classList.add("is-visible");
      form.reset();
    } else {
      status.classList.remove("is-visible");
    }
  });
}

/* ---------- წელი ფუტერში ---------- */
document.getElementById("year").textContent = now.getFullYear();
