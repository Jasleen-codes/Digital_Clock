function updateClock() {
    
const now = new Date();
console.log(now);
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());

let hours = now.getHours();
let ampm = hours >=12 ? "PM" : "AM";
hours = hours % 12;
hours = hours ? hours :12;
console.log(hours);
console.log(ampm);

if (hours < 10) {
    hours = '0' + hours;
}
let minutes = now.getMinutes();
let seconds = now.getSeconds();

if (minutes < 10) {
    minutes = '0' + minutes;
}

if (seconds < 10) {
    seconds = '0' + seconds;
}
console.log(hours);
console.log(minutes);
console.log(seconds);
console.log(ampm);

const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
document.getElementById("clock").textContent = timeString;

console.log(timeString);

const dateString = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

document.getElementById("date").textContent = dateString;
}
updateClock();
setInterval(updateClock, 1000);