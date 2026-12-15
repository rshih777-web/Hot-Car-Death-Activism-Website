/* .js files add interaction to your website */
var factList = [
  "The majority of hot car deaths occur when a caregiver forgets a child in the car, often      due to changes in routine.",
  "Hot car deaths also occur when children gain access to a vehicle on their own.",
  "Infants and young children are particularly vulnerable because their bodies heat up three    to five times faster than adults.",
  "Cars heat up quickly, even with windows slightly open because of the greenhouse effect. Temperatures can rise by 20°F (11°C) in just 10 minutes and 40°F (22°C) in an hour.", 
  "Heatstroke can lead to organ damage (when the core body temperature reaches 104°F) and death (at 107°F).",
  "A hot car death can occur even when the outside temperature is relatively mild, as little as 60-70 degrees Fahrenheit.",
  "Children dying from vehicular heatstroke is one of the leading causes of non-crash, vehicle-related deaths for those ages 14 and younger.",
  "Heatstroke deaths have occurred even in vehicles parked in shaded areas.",
  "Opening or lowering the windows does little or nothing to slow this process.",
];

var fact = document.getElementById("fact");
var factButton = document.getElementById("factButton");
var factCount = 0;

if (factButton) {
  factButton.addEventListener("click", displayFact);
}

function displayFact() {
  fact.innerHTML = factList[factCount];
  factCount+=1;
  if (factCount == factList.length) {
    factCount = 0;
  }
}


var helpList = [
  "Look before you lock. Lock before you leave.",
  "Create Reminders - Place an important item that you need in the car in the back seat with your child.",
  "Be vigilant if you have a change in routine.",
  "Place something next to you like a stuffed animal that will remind you of your child.",
  "Never leave pets in your car on warm days.",
  "If you see an animal in distress in a parked vehicle note the license plate, vehicle colour, make and model and ask managers of nearby businesses to page the owner to return to their vehicle immediately.",
  "If an animal trapped in a car is showing clear signs of heatstroke or other distress symptoms, call your local animal control agency, police, RCMP or the BC SPCA.",
  "Never leave your child unattended in a vehicle, even for a short time.",
  "Use a car alarm or a child safety lock to prevent unauthorized access to your vehicle.",
  "Teach your children about the dangers of hot cars and how to stay safe.",
  "Be a good neighbor and keep an eye out for children in hot cars.",
  "If you see a child or pet left in a hot car, call 911 immediately and alert local authorities.",
  "Do NOT break the window. You risk harming yourself and the child or animal inside the car.",
];

var help = document.getElementById("help");
var helpButton = document.getElementById("helpButton");
var helpCount = 0;

if (helpButton) {
  helpButton.addEventListener("click", displayHelp);
}

function displayHelp() {
  help.innerHTML = helpList[helpCount];
  helpCount++;
  if (helpCount == helpList.length) {
    helpCount = 0;
  }
}