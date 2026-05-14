const noteForm = document.querySelector("#noteForm");
const noteInput = document.querySelector("#noteInput");
const notesList = document.querySelector("#notesList");
const notesCount = document.querySelector("#notesCount");

let notes = JSON.parse(localStorage.getItem("lab12_notes")) || [];

function saveNotes() {
    localStorage.setItem("lab12_notes", JSON.stringify(notes));
}

function renderNotes() {
    notesList.innerHTML = "";
    notesCount.textContent = notes.length;

    if (notes.length === 0) {
        notesList.innerHTML = '<div class="note-card"><p>Нотаток поки немає.</p></div>';
        return;
    }

    notes.forEach((note, index) => {
        const card = document.createElement("article");
        card.className = "note-card";

        const text = document.createElement("p");
        text.textContent = note.text;

        const button = document.createElement("button");
        button.className = "delete-note";
        button.textContent = "Видалити";
        button.dataset.index = index;

        card.append(text, button);
        notesList.append(card);
    });
}

noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = noteInput.value.trim();

    if (!text) {
        return;
    }

    notes.push({
        text: text,
        createdAt: new Date().toLocaleString("uk-UA")
    });

    noteInput.value = "";
    saveNotes();
    renderNotes();
});

notesList.addEventListener("click", (event) => {
    if (!event.target.classList.contains("delete-note")) {
        return;
    }

    const index = Number(event.target.dataset.index);
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
});

renderNotes();

const slides = document.querySelectorAll(".slide");
const prevSlideButton = document.querySelector("#prevSlide");
const nextSlideButton = document.querySelector("#nextSlide");
const slideCounter = document.querySelector("#slideCounter");

let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
    slideCounter.textContent = `${index + 1} / ${slides.length}`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

nextSlideButton.addEventListener("click", nextSlide);
prevSlideButton.addEventListener("click", prevSlide);

setInterval(nextSlide, 3000);

showSlide(currentSlide);

const timerDisplay = document.querySelector("#timerDisplay");
const startTimerButton = document.querySelector("#startTimer");
const pauseTimerButton = document.querySelector("#pauseTimer");
const resetTimerButton = document.querySelector("#resetTimer");
const timerMessage = document.querySelector("#timerMessage");

const initialTime = 25 * 60;
let timeLeft = initialTime;
let timerInterval = null;

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
}

function startTimer() {
    if (timerInterval !== null) {
        return;
    }

    timerMessage.textContent = "Таймер працює.";

    timerInterval = setInterval(() => {
        timeLeft -= 1;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timeLeft = 0;
            updateTimerDisplay();
            timerMessage.textContent = "Час відпочити!";
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerMessage.textContent = "Таймер поставлено на паузу.";
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = initialTime;
    updateTimerDisplay();
    timerMessage.textContent = "Натисніть «Старт», щоб почати роботу.";
}

startTimerButton.addEventListener("click", startTimer);
pauseTimerButton.addEventListener("click", pauseTimer);
resetTimerButton.addEventListener("click", resetTimer);

updateTimerDisplay();