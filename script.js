//##################### GENERAL SCRIPT START ####################################################

//--------------Active Nav Link Indicator
//this will give the page name
const activePage = window.location.pathname;
//To get navbar links
const navbarLinks = document.querySelectorAll("nav a");
navbarLinks.forEach((link) => {
  //check if the link is the same as the active link
  if (link.href.includes(`${activePage}`)) {
    //add active class to change link background color
    link.classList.add("active");
  }
});
//-------------- Active Nav Link Indicator Script Ends ------------------------

//----------- Scroll to top script starts ----------------------------------
const topArrow = document.getElementById("scroll-to-top"); //select arrow section
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    //if the current location is not top of the page
    topArrow.classList.add("show"); //show arrow
  } else {
    //if the current location is top of the page
    topArrow.classList.remove("show"); //hide arrow
  }
});
topArrow.addEventListener("click", () => {
  window.scrollTo(0, 0); //scroll to top if arrow is clicked
});
//----------- Scroll to top script ends ------------------------------------

//######################### GENERAL SCRIPT END ############################################

//##################### HELP CENTER PAGE SCRIPT START #####################################

//Frequently asked questions-----------------------
//to select all elements with a class name question-container
const questionContainer = document.querySelectorAll(".question-container");
//loop through all selected elements
questionContainer.forEach((question) => {
  //if the selected element is clicked,
  question.addEventListener("click", () => {
    //expand or collapse section
    question.classList.toggle("active");
  });
});
//##################### HELP CENTER PAGE SCRIPT END #####################################

//##################### HOME PAGE SCRIPT START #########################################

//FORM VALIDATION AND SETTING USERNAME AT THE TOP OF PAGE
//select needed elements by their IDs
const form = document.getElementById("form");
const submit = document.getElementById("submit-btn");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const phoneNumber = document.getElementById("mobile");
const email = document.getElementById("email");

//Function to show error message if form failed validation
const showErrorFor = (input, errorMessage) => {
  const formCtrl = input.parentElement; //this will select form-control div
  const small = formCtrl.querySelector("small"); //this will select small tag
  small.innerText = errorMessage; //Add the error message inside small
  formCtrl.className = "form-control error"; // add error class to form-control div
};

//Function to show success if form succeed validation
const showSuccessFor = (input) => {
  const formCtrl = input.parentElement; //this will select form-control div
  formCtrl.className = "form-control success"; // add success class to form-control div
};

//Function to check if email is valid
const checkEmail = (email) => {
  let atSymbol = email.indexOf("@"); //find the index of @ symbol
  if (atSymbol < 1) {
    // if @ symbol index was less than 1
    return false;
  }
  let dot = email.lastIndexOf("."); //find the last index of .
  if (dot <= atSymbol + 2) {
    //if . position was after the @ or after @+1
    return false;
  }
  if (dot == email.length - 1) {
    //if . index was the last character in the email
    return false;
  }
  return true; //else return true
};

//Function to check if input contain numbers only
const checkNumbers = (input) => {
  let check = /^[0-9]+$/; //regular expression to check of input contains numbers only
  if (check.test(input)) {
    //if input passed the test
    return true;
  } else {
    //if input failed the test
    return false;
  }
};

//Function to check if input contain characters only
const checkCharacters = (input) => {
  let checkChar = /^[A-Za-z]+$/; //regular expression to check of input contains characters only
  if (checkChar.test(input)) {
    //if input passed the test
    return true;
  } else {
    //if input failed the test
    return false;
  }
};

const validateInput = () => {
  //get the entered values without white spaces
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const phoneNumberValue = phoneNumber.value.trim();
  const emailValue = email.value.trim();

  if (firstNameValue == "") {
    //check if first name is empty
    showErrorFor(firstName, "First name can not be blank"); //add error class and show error message
  } else if (firstNameValue.length < 3) {
    //  if the first name has less than 3 characters
    showErrorFor(firstName, "First name should have at least 3 characters"); //add error class and show error message
  } else if (!checkCharacters(firstNameValue)) {
    //if first name doesn't contain characters only
    showErrorFor(firstName, "First name can not contain numbers"); //add error class and show error message
  } else {
    showSuccessFor(firstName); //add success class
  }

  if (lastNameValue == "") {
    // if last name is empty
    showErrorFor(lastName, "Last name can not be blank"); //add error class and show error message
  } else if (lastNameValue.length < 3) {
    //if the last name has less than 3 characters
    showErrorFor(lastName, "Last name should have at least 3 characters"); //add error class and show error message
  } else if (!checkCharacters(lastNameValue)) {
    //if last name doesn't contain characters only
    showErrorFor(lastName, "Last name can not contain numbers"); //add error class and show error message
  } else {
    showSuccessFor(lastName); //add success class
  }

  if (phoneNumberValue == "") {
    //if phone number is empty
    showErrorFor(phoneNumber, "Mobile Number can not be blank"); //add error class and show error message
  } else if (phoneNumberValue.length !== 8) {
    //if phone number length is not equal to 8
    showErrorFor(phoneNumber, "Phone number should contain 8 characters"); //add error class and show error message
  } else if (!checkNumbers(phoneNumberValue)) {
    //if phone number does not contain numbers only
    showErrorFor(phoneNumber, "Phone number should contain numbers only"); //add error class and show error message
  } else {
    showSuccessFor(phoneNumber); //add success class
  }

  if (emailValue == "") {
    //if email is empty
    showErrorFor(email, "Email can not be blank"); //add error class and show error message
  } else if (!checkEmail(emailValue)) {
    //if email is invalid
    showErrorFor(email, "Invalid Email"); //add error class and show error message
  } else {
    showSuccessFor(email); //add success class
  }

  localStorage.setItem("firstNameValue", firstNameValue); //save first name value to the local storage
  localStorage.setItem("lastNameValue", lastNameValue); //save last name value to the local storage

  successMsg(firstNameValue); //show success message after registration
};

//function for registeration section in the header of each page
const setUserName = () => {
  document.getElementById("registration-link").innerHTML = ""; //clear the content of registration-link div
  if (
    localStorage.getItem("firstNameValue") == null &&
    localStorage.getItem("lastNameValue") == null
  ) {
    //if the user have not registered yet
    let registerImg = document.createElement("img"); //create img element
    registerImg.src = "./images/header/user-profile.png"; //add src attribute to img element
    document.getElementById("registration-link").appendChild(registerImg); //add img element to registration-link div
    let register = document.createElement("a"); //add a tag
    register.id = "register-name"; //assign id to the a tag
    register.href = "home.html#register-section"; //add href to the a tag pointing to the register your interest section
    register.className = "register"; //add class name to the a tag
    document.getElementById("registration-link").appendChild(register); //add a tag to the registration-link div
    document.getElementById("register-name").innerHTML = "Register"; //add text inside the created a tag
  } else {
    //if user have already registered
    let registerImg = document.createElement("img"); //create img element
    registerImg.src = "./images/header/user-profile.png"; //add src attribute to the img
    document.getElementById("registration-link").appendChild(registerImg); //add img element to registration-link div
    let register = document.createElement("a"); // add a tag
    register.id = "register-name"; //assign id to the a tag
    register.href = "home.html#register-section"; //add href to the a tag pointing to the register your interest section
    register.className = "register"; //add class name to the a tag
    document.getElementById("registration-link").appendChild(register); //add a tag to the registration-link div
    document.getElementById("register-name").innerHTML =
      localStorage.getItem("firstNameValue") +
      " " +
      localStorage.getItem("lastNameValue"); //add username inside the created a tag
  }
};

//sendDate function
const sendData = (firstName, successRate, count) => {
  if (successRate === count) {
    //if all fields contains success class
    const successMsg = document.getElementById("success-message"); //select success-message div
    successMsg.innerHTML = `Thank you ${firstName}, you have registered successfully`; //add success message inside success-message div
    successMsg.style = "visibility:visible;color:#ABB4C4"; //add styling to the message

    //delete all values and reload page after 3 seconds
    setTimeout(() => {
      successMsg.style.display = "none"; //remove success message
      document.querySelectorAll("input").forEach((input) => {
        input.value = ""; //delete entered data
      });
      //remove success class
      const inputFields = document.getElementsByClassName("form-control"); //select divs with form-control class
      //loop through them and remove success class
      for (let i = 0; i < inputFields.length; i++) {
        inputFields[i].classList.remove("success");
      }
      //reload the page
      location.reload();
    }, 3000);
  }
};

//final success message
const successMsg = (firstName) => {
  let formControl = document.getElementsByClassName("form-control"); //select divs with form-control class
  let count = formControl.length - 1; //count the number of divs
  for (let i = 0; i <= count; i++) {
    if (formControl[i].className == "form-control success") {
      //if div contain success class
      let successRate = 0 + i; //update the number of div containing success class
      sendData(firstName, successRate, count);
    } else {
      //if div does not contain success class
      return false;
    }
  }
};

//form element on submit event
form.addEventListener("submit", (e) => {
  //when the form is submitted
  e.preventDefault();
  validateInput(); //validate user input
});

//FORM VALIDATION AND SETTING USERNAME AT THE TOP OF PAGE ENDS

//--------------popular products vertical scrolling
let scrollContainer = document.querySelector(".popular-gallery"); //will select popular-gallery
let backBtn = document.getElementById("back-btn"); //will select back-btn
let nextBtn = document.getElementById("next-btn"); //will select next-btn

//scroll using mosue (vertical)
scrollContainer.addEventListener("wheel", (e) => {
  e.preventDefault();
  scrollContainer.scrollLeft += evnt.deltaY;
  scrollContainer.style.scrollBehavior = "auto";
});

//scroll to the right side if nextBtn is clicked
nextBtn.addEventListener("click", () => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft += 260;
});

//scroll to the left side if nextBtn is clicked
backBtn.addEventListener("click", () => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft -= 260;
});
//--------------popular products vertical scrolling ends----------------

//############################ HOME PAGE SCRIPT ENDS ##############################################
