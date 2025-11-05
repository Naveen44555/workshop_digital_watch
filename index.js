// function digitalclock(){
//  var time= new Date()
//  var hours=time.getHours().toString().padStart(2,'0')
//  var minutes = time.getMinutes().toString().padStart(2,'0')
//  var seconds = time.getSeconds().toString().padStart(2,'0')
//  document.getElementById('clock').textContent=`${hours}:${minutes}:${seconds}`
// }
// setInterval(digitalclock,1000)
// digitalclock();


function updateClock() {
    const now = new Date();

    // Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour to 12-hour format
    hours = hours % 12 || 12;

    // Format with leading zeros
    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    // Display time
    document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Date
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    const day = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();

    document.getElementById("day").textContent = day;
    document.getElementById("date").textContent = date;
    document.getElementById("month").textContent = month;
    document.getElementById("year").textContent = year;
}

// Update every second forever
setInterval(updateClock, 1000);
updateClock(); // initial call
