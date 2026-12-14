function updateClock() {
    const now = new Date();

    //time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    //12 hours format
    hours = hours % 12 || 12;

    //add 0 before single digit

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    //final time
    const time = `${hours}:${minutes}:${seconds}`;

    document.getElementById("time").textContent = time;

    //Date
    const day = String(now.getDate()).padStart(2, "0");

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const year = now.getFullYear();

    const date = `${day}:${month}:${year}`;

    document.getElementById("date").textContent = date;
}

//run immediately
updateClock()
// update every seconds
setInterval(updateClock, 1000);
