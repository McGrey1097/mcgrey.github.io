const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "./images/amg-gt-r-pro.jpg") {
    myImage.setAttribute("src", "./images/asap-mercedes-amg-gt-12.avif");
  } else {
    myImage.setAttribute("src", "./images/amg-gt-r-pro.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  let storedName = localStorage.getItem("name");
  myHeading.textContent = `Welcome to Two Beasts One Dream, ${storedName}`;
}
myButton.addEventListener("click", () => {
  setUserName();
});
