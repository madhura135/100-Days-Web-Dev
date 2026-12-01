function fetchRandomUser() {
  let data = fetch("https://randomuser.me/api/")
    .then((data) => {
      let converted = data.json;
    })
    .then((converted) => {
      console.log(converted);
    });
}

let name = document.getElementById("name");
let details = document.getElementById("details");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  console.log("clicked..");
});
