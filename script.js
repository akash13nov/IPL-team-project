let IPLteam = [
  {
    team: "CSK",
    primaryColor: "yellow",
    secondayColor: "blue",
    fullName: "Chennai Super Kings",
    trophies: 5,
    captain: "MSD",
  },
  {
    team: "DC",
    primaryColor: "blue",
    secondayColor: "red",
    fullName: "Delhi Capitals",
    trophies: 0,
    captain: "AxarP.",
  },
  {
    team: "RCB",
    primaryColor: "red",
    secondayColor: "darkblue",
    fullName: "Royal Challengers B",
    trophies: 1,
    captain: "RajatP.",
  },
  {
    team: "MI",
    primaryColor: "blue",
    secondayColor: "gold",
    fullName: "Mumbai Indians",
    trophies: 5,
    captain: "Hardik.P",
  },
  {
    team: "KKR",
    primaryColor: "purple",
    secondayColor: "gold",
    fullName: "Kolkata Knight Riders",
    trophies: 3,
    captain: "Ajinkya.R",
  },
  {
    team: "SH",
    primaryColor: "darkred",
    secondayColor: "gold",
    fullName: "Sunrisers Hyderabad",
    trophies: 5,
    captain: "MSD",
  },
  {
    team: "GT",
    primaryColor: "navy",
    secondayColor: "gold",
    fullName: "Gujarat Titans",
    trophies: 1,
    captain: "Shubman.G",
  },
  {
    team: "RR",
    primaryColor: "magenta",
    secondayColor: "midnightblue",
    fullName: "Rajasthan Royals",
    trophies: 1,
    captain: "Sanju.S",
  },
];

let team = document.querySelector(".team");
let fullName = document.querySelector(".full-name");
let trophies = document.querySelector(".trophies");
let captain = document.querySelector(".captain");
let box = document.querySelector(".box");
let hide = document.querySelectorAll(".hide");
let btn = document.querySelector("#btn");
let main = document.querySelector(".main");

btn.addEventListener("click", function () {
  hide.forEach((el) => {
    el.style.display = "flex";
  });
  let winner = IPLteam[Math.floor(Math.random() * IPLteam.length)];
  box.style.backgroundColor = winner.secondayColor;
  main.style.backgroundColor = winner.primaryColor;
  team.innerHTML = winner.team;
  fullName.innerHTML = winner.fullName;
  trophies.innerHTML = winner.trophies;
  captain.innerHTML = winner.captain;
});
