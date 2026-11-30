
const TOTAL_DAYS = 75;
const TOTAL_TASKS = 5;

const defaultTasks = [false, false, false, false, false];

// Date format
function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Challenge start date
let startDate = localStorage.getItem("challengeStart");

if (!startDate) {
  startDate = localDate(new Date());
  localStorage.setItem("challengeStart", startDate);
}

const start = new Date(startDate + "T00:00:00");

const today = new Date();
today.setHours(0, 0, 0, 0);

const elapsed = Math.floor(
  (today - start) / 86400000
);

const currentDay = Math.min(
  TOTAL_DAYS,
  Math.max(1, elapsed + 1)
);

let selectedDay = currentDay;

// Storage key
function getStorageKey(dayNumber) {
  const date = new Date(start);

  date.setDate(start.getDate() + dayNumber - 1);

  return "tasks_" + localDate(date);
}

// Get tasks
function getTasks() {
  try {
    const saved = localStorage.getItem(
      getStorageKey(selectedDay)
    );

    if (!saved) {
      return [...defaultTasks];
    }

    const tasks = JSON.parse(saved);

    if (!Array.isArray(tasks) || tasks.length !== TOTAL_TASKS) {
      return [...defaultTasks];
    }

    return tasks.map(Boolean);

  } catch (error) {
    return [...defaultTasks];
  }
}

// Save tasks
function saveTasks(tasks) {
  localStorage.setItem(
    getStorageKey(selectedDay),
    JSON.stringify(tasks)
  );
}

// Update progress
function updateProgress() {
  const tasks = getTasks();

  const completed = tasks.filter(Boolean).length;

  const percentage = Math.round(
    (completed / TOTAL_TASKS) * 100
  );

  document.getElementById("day").textContent =
    `DAY ${selectedDay} / ${TOTAL_DAYS}`;

  document.getElementById("percent").textContent =
    percentage + "%";

  document.getElementById("bar").style.width =
    percentage + "%";

  document.getElementById("count").textContent =
    `${completed} / ${TOTAL_TASKS} Tasks Completed`;
}

// Setup tasks
function setupTasks() {
  const tasks = getTasks();

  const checkboxes = document.querySelectorAll(
    ".habit-checkbox"
  );

  checkboxes.forEach((checkbox, index) => {

    checkbox.checked = tasks[index];

    checkbox.onchange = function () {
      const updatedTasks = getTasks();

      updatedTasks[index] = checkbox.checked;

      saveTasks(updatedTasks);

      updateProgress();
      updateCalendar();
    };

  });
}

// Exercise Library
const exercises = {

  warmup: [
    ["Arm Circles", "धीरे-धीरे दोनों हाथों को गोल घुमाएँ।"],
    ["Neck Mobility", "गर्दन को आराम से दाएँ और बाएँ घुमाएँ।"],
    ["Shoulder Rolls", "कंधों को आगे और पीछे घुमाएँ।"],
    ["Marching in Place", "एक ही जगह पर धीरे-धीरे चलें।"],
    ["Torso Twists", "कमर को आराम से दाएँ और बाएँ घुमाएँ।"],
    ["Leg Swings", "सहारे के साथ पैर को हल्के से आगे-पीछे करें।"],
    ["Ankle Rotations", "टखनों को धीरे-धीरे गोल घुमाएँ।"],
    ["Hip Circles", "कमर को धीरे-धीरे गोल घुमाएँ।"],
    ["Walking Warm-up", "हल्की गति से पैदल चलें।"],
    ["Dynamic Stretching", "शरीर को आराम से गतिशील स्ट्रेच करें।"]
  ],

  cardio: [
    ["Jumping Jacks", "आरामदायक गति से हाथ और पैरों को खोलें-बंद करें।"],
    ["High Knees", "एक जगह खड़े होकर घुटनों को बारी-बारी उठाएँ।"],
    ["Butt Kicks", "एक जगह धीरे-धीरे एड़ियों को पीछे की ओर उठाएँ।"],
    ["Jogging", "हल्की गति से दौड़ने का अभ्यास करें।"],
    ["Skipping", "रस्सी के साथ या बिना रस्सी के हल्की स्किपिंग करें।"],
    ["Mountain Climbers", "आरामदायक गति से पैरों को बारी-बारी आगे लाएँ।"],
    ["Fast Walking", "अपनी क्षमता के अनुसार तेज चलें।"],
    ["Dancing", "पसंदीदा संगीत पर आराम से डांस करें।"],
    ["Step-ups", "मजबूत नीची सीढ़ी पर सावधानी से कदम रखें।"],
    ["Shadow Boxing", "बिना किसी संपर्क के हवा में हल्के पंच करें।"]
  ],

  strength: [
    ["Push-ups", "हाथों के सहारे शरीर को नियंत्रित तरीके से ऊपर-नीचे करें।"],
    ["Squats", "कुर्सी पर बैठने जैसी नियंत्रित गति अपनाएँ।"],
    ["Lunges", "एक पैर आगे रखकर आराम से घुटने मोड़ें।"],
    ["Plank", "शरीर को सीधी स्थिति में स्थिर रखें।"],
    ["Side Plank", "एक तरफ करवट लेकर शरीर को सहारा दें।"],
    ["Wall Sit", "दीवार के सहारे बैठने जैसी स्थिति बनाएँ।"],
    ["Glute Bridge", "पीठ के बल लेटकर कूल्हों को धीरे उठाएँ।"],
    ["Bird Dog", "चारों हाथ-पैर की स्थिति में विपरीत हाथ और पैर बढ़ाएँ।"],
    ["Superman", "पेट के बल लेटकर हाथ और पैर हल्के उठाएँ।"],
    ["Calf Raises", "पंजों के सहारे एड़ियों को धीरे उठाएँ।"],
    ["Knee Push-ups", "घुटनों को जमीन पर रखकर पुश-अप करें।"],
    ["Incline Push-ups", "मजबूत ऊँची सतह के सहारे पुश-अप करें।"],
    ["Reverse Lunges", "एक पैर पीछे ले जाकर नियंत्रित तरीके से झुकें।"],
    ["Dead Bug", "पीठ के बल लेटकर विपरीत हाथ और पैर बढ़ाएँ।"],
    ["Standing Crunches", "खड़े होकर कोहनी और घुटने को आराम से पास लाएँ।"],
    ["Bicycle Crunches", "पीठ के बल लेटकर पैरों को साइकिल जैसी गति दें।"],
    ["Wall Push-ups", "दीवार के सहारे पुश-अप करें।"],
    ["Step-ups", "मजबूत नीची सीढ़ी पर बारी-बारी कदम रखें।"],
    ["Bear Crawl", "हाथों और पैरों के सहारे नियंत्रित तरीके से आगे बढ़ें।"],
    ["Child's Pose", "आराम से बैठकर शरीर को हल्का स्ट्रेच करें।"]
  ]

};

// Create exercise items
function renderExercises(listId, exerciseList) {
  const container = document.getElementById(listId);

  if (!container) return;

  container.innerHTML = "";

  exerciseList.forEach((exercise, index) => {

    const item = document.createElement("details");

    item.className = "exercise-item";

    const title = document.createElement("summary");

    title.textContent =
      `${index + 1}. ${exercise[0]}`;

    const description = document.createElement("p");

    description.textContent = exercise[1];

    item.appendChild(title);
    item.appendChild(description);

    container.appendChild(item);

  });
}

// Load Exercise Library
function loadExerciseLibrary() {

  renderExercises(
    "warmup-list",
    exercises.warmup
  );

  renderExercises(
    "cardio-list",
    exercises.cardio
  );

  renderExercises(
    "strength-list",
    exercises.strength
  );

}

// Update Calendar
function updateCalendar() {

  const calendar = document.getElementById("calendar");

  if (!calendar) return;

  calendar.innerHTML = "";

  for (let i = 1; i <= TOTAL_DAYS; i++) {

    const key = getStorageKey(i);

    let tasks;

    try {

      tasks = JSON.parse(
        localStorage.getItem(key) ||
        JSON.stringify(defaultTasks)
      );

      if (!Array.isArray(tasks) || tasks.length !== 5) {
        tasks = [...defaultTasks];
      }

    } catch (error) {

      tasks = [...defaultTasks];

    }

    const completed = tasks.filter(Boolean).length;

    const box = document.createElement("div");

    box.className = "day-box";

    if (i === currentDay) {
      box.classList.add("today");
    }

    if (i === selectedDay) {
      box.classList.add("selected");
    }

    if (completed === TOTAL_TASKS) {
      box.classList.add("done");
    }

    box.innerHTML =
      `${i}<small>${completed}/5</small>`;

    box.onclick = function () {

      selectedDay = i;

      setupTasks();
      updateProgress();
      updateCalendar();

    };

    calendar.appendChild(box);

  }

}

// Start App
function startApp() {

  setupTasks();

  updateProgress();

  updateCalendar();

  loadExerciseLibrary();

}

// Run Application
startApp();
