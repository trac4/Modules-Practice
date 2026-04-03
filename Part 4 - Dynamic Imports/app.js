// method will get current clock in 24-hour format
let currentHour = new Date().getHours();
// console.log(currentHour);

let darkHourTime = 22;
let lightHourTime = 8;

 async function themeSetter() {

    let theme = await import('./theme.mjs');

    if (currentHour >= darkHourTime || currentHour < lightHourTime) {
        theme.setDarkTheme();
    } else {
        theme.setLightTheme();
    }
}


themeSetter();