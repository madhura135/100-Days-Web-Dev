const nameE1 = document.getElementById("name");
const nameSpan = document.getElementById("name-span");
const details = document.getElementById("details");
const btn = document.getElementById("btn");
const img = document.getElementById("img");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const gendre = document.getElementById("gendre");
const userLocation = document.getElementById("location");

async function fetchData() {

  const response = await fetch("https://randomuser.me/api/");
  const data = await response.json();

  // ✅ FIX 2: Changed 'user[0]' to 'data.results[0]'. The API wraps the user inside a 'results' array, not at the root level.
  // Also renamed the variable to 'user' so all your lines below (user.name, user.email, etc.) work without rewriting them!
  const user = data.results[0];

  // ✅ FIX 3: Removed the 'randomUser' line completely. The API already generates a single random user on every fetch call, so Math.random() is unnecessary.

  nameE1.innerText = `${user.name.first} ${user.name.last}`;
  nameSpan.innerText = `${user.name.first}`;

  img.setAttribute("src", user.picture.large);

  email.innerText = user.email;
  phone.innerText = user.phone;

  // ✅ FIX 4: Changed 'location' to 'userLocation' (to match your variable at the top) and extracted '.city' and '.country' so it doesn't display "[object Object]".
  userLocation.innerText = `${user.location.city}, ${user.location.country}`;

  gendre.innerText = user.gender;
}

btn.addEventListener("click", fetchData);
