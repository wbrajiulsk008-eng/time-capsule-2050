
const form = document.getElementById("capsuleForm");
const nameInput = document.getElementById("userName");
const letterInput = document.getElementById("letter");
const dateInput = document.getElementById("unlockDate");
const message = document.getElementById("message");
const capsuleList = document.getElementById("capsuleList");

let capsules = JSON.parse(
  localStorage.getItem("timeCapsules") || "[]"
);

// Today's date
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = todayString;

// Save a new letter
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const letter = letterInput.value.trim();
  const unlockDate = dateInput.value;

  if (!name || !letter || !unlockDate) {
    message.textContent = "Please fill in all fields.";
    return;
  }

  if (unlockDate < todayString) {
    message.textContent = "Please choose a future date.";
    return;
  }

  const capsule = {
    id: Date.now(),
    name: name,
    letter: letter,
    unlockDate: unlockDate
  };

  capsules.push(capsule);

  localStorage.setItem(
    "timeCapsules",
    JSON.stringify(capsules)
  );

  message.textContent = "🔒 Your letter is sealed!";

  form.reset();
  dateInput.min = todayString;

  renderCapsules();
});

// Show saved letters
function renderCapsules() {
  capsuleList.innerHTML = "";

  if (capsules.length === 0) {
    capsuleList.textContent =
      "No time capsules yet. Create your first letter!";
    return;
  }

  capsules.forEach(function(capsule) {
    const card = document.createElement("div");

    card.style.cssText =
      "background:#101a32;border:1px solid #405681;" +
      "padding:18px;margin:15px 0;border-radius:12px;";

    const title = document.createElement("h3");
    title.textContent = "✉️ " + capsule.name;

    const date = document.createElement("p");
    date.textContent = "Unlock date: " + capsule.unlockDate;

    const status = document.createElement("p");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const letter = document.createElement("p");

    letter.textContent = capsule.letter;
    letter.style.whiteSpace = "pre-wrap";

    if (capsule.unlockDate <= todayString) {
      status.textContent = "🔓 Your letter is unlocked!";
      summary.textContent = "Open your letter";
      details.appendChild(summary);
      details.appendChild(letter);
      card.appendChild(title);
      card.appendChild(date);
      card.appendChild(status);
      card.appendChild(details);
    } else {
      status.textContent = "🔒 Locked — waiting for the future";
      card.appendChild(title);
      card.appendChild(date);
      card.appendChild(status);
    }

    capsuleList.appendChild(card);
  });
}

// Refresh unlock status every minute
renderCapsules();
setInterval(renderCapsules, 60000);
