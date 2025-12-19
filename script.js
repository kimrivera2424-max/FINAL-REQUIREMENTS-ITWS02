const users = JSON.parse(localStorage.getItem("users")) || {};

const fitnessData = [
{
  title: "Chest",
  image: "chest.jpg",
  exercises: "Push-ups, Bench Press, Chest Fly, Decline and Incline Bench",
  info: "The chest muscles help with pushing movements and upper body strength."
},
{
  title: "Back",
  image: "back.jpg",
  exercises: "Pull-ups, Deadlifts, Lat Pulldown, T Bar Row",
  info: "Back muscles support posture and pulling strength."
},
{
  title: "Shoulders",
  image: "shoulders.jpg",
  exercises: "Overhead Press, Lateral Raises, Front Raises, Face Pulls",
  info: "Shoulders help lift, rotate, and stabilize the arms."
},
{
  title: "Arms",
  image: "arms.jpg",
  exercises: "Bicep Curls, Tricep Dips, Hammer Curls, Overhead Extensions",
  info: "Arm muscles control lifting and pushing movements."
},
{
  title: "Legs",
  image: "legs.jpg",
  exercises: "Squats, Lunges, Leg Press, Calf Raises",
  info: "Leg muscles give strength for walking, running, and jumping."
},
{
  title: "Core",
  image: "core.jpg",
  exercises: "Plank, Crunches, Russian Twists, Cable Crunches",
  info: "Core muscles stabilize the body and protect the spine."
 }
];


function register() {
  if (!regUser.value || !regPass.value) {
    alert("Fill all fields");
    return;
  }

  users[regUser.value] = regPass.value;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered successfully!");
}


function login() {
  if (users[loginUser.value] === loginPass.value) {
    localStorage.setItem("loggedInUser", loginUser.value);
    authSection.classList.add("hidden");
    fitnessSection.classList.remove("hidden");
    loadFitness();
  } else {
    alert("Invalid login");
  }
}

function loadFitness() {
  fitnessGrid.innerHTML = "";

  for (let i = 0; i < fitnessData.length; i++) {
    const item = fitnessData[i];

  fitnessGrid.innerHTML += `
  <div class="card" onclick="toggleInfo(${i})">
  <img src="${item.image}">
  <h3>${item.title}</h3>
  <p><strong>Exercises:</strong> ${item.exercises}</p>
  <div id="info${i}" class="details">
  <strong>Information:</strong>
  <p>${item.info}</p>
        </div>
      </div>
    `;
  }
}

function toggleInfo(index) {
  const info = document.getElementById("info" + index);
  info.style.display = info.style.display === "block" ? "none" : "block";
}

function logout() {
  localStorage.removeItem("loggedInUser");
  authSection.classList.remove("hidden");
  fitnessSection.classList.add("hidden");
}

function forgotPassword() {
  const user = prompt("Enter username:");
  alert(users[user] ? "Password: " + users[user] : "User not found");
}

window.onload = function () {
  const user = localStorage.getItem("loggedInUser");
  if (user) {
    authSection.classList.add("hidden");
    fitnessSection.classList.remove("hidden");
    loadFitness();
  }
};
