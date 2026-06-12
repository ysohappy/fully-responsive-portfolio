const lightBtn = document.getElementById("light-btn");
const darkBtn = document.getElementById("dark-btn");

function setTheme(theme){

    if(theme === "dark"){

        document.body.classList.add("dark-mode");

        darkBtn.classList.add("active");
        lightBtn.classList.remove("active");

    }else{

        document.body.classList.remove("dark-mode");

        lightBtn.classList.add("active");
        darkBtn.classList.remove("active");
    }

    localStorage.setItem("theme",theme);
}

const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

lightBtn.addEventListener("click",() => setTheme("light"));
darkBtn.addEventListener("click",() => setTheme("dark"));