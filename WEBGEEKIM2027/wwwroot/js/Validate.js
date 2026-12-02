
window.onload = pageInitilize;

function pageInitilize(); {
    mobilePrefInitilize();
    dayInitilize();
    yearInitilize();
}


function yearInitilize() {
    var bYear = document.getElementById("year");
    const minAge = 15;
    const curretYear = new Date().getFullYear();

    for (var i = 2024; i >= 1900; i--) {
        var option = document.createElement("option")
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }


function dayInitilize() {

    var bDay = document.getElementById("day");

    for (var i = 1; i <= 31; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bDay.appendChild(option);
    }

    bDay.selectedIndex = 11;


}

function






function mobilePrefInitilize() {
    
    var prefs = ["050", "052", "053", "054", "055", "058", "059"]
    var mPref = document.getElementById("mPhonePref");

    for (var i = 0; i < prefs.length; i++) {
         var option = document.createElement("option")
         option.value = prefs[i];
         option.text = prefs[i];
        mPref.appendChild(option);
         }

        // ברירת מחדל
        mPref.selectedIndex("053")

function showPassword() {

    var pass = document.getElementById("uPass");

    if (pass.type === "password") {
        pass.type = "text";
    }
    else {
        pass.type = "password"
    }
 }


function validate() {
    var fname = fNameOk();//בדיקת שם פרטי
    var lname = lNameOk();//בדיקת שם משפחה
    var email = emailOk()//בדיקת אימייל
    var password = passwordOk(); //בדיקת סיסמה
    var confirmPassword = confirmPasswordOk(); //בדיקת אימות סיסמה
    var phone = phoneOk(); //בדיקת טלפון

    var result = fname && lname && email && password && confirmPassword && phone;

    return false;
}

function ResetError(controlName) {
    var control = document.getElementById(controlName);
    var errorcontrol = document.getElementById(controlName + "_error");

    //איפוס
    errorControl.innerHTML = "";
    control.style.borderColor = "";


}


function showError(controlName, errorMessage)
{
    var control = document.getElementById(controlName);
    var errorControl = document.getElementById(controlName)

}

function fNameOk() {

    var fname = document.getElementById("fName");

    //איפוס
    resetError("fName");

    if (fname.value.length == 0) {
        showError("fName", "חסר שם פרטי!");
        return false;
    }

    return true;
}

function lNameOk() {

    var lname = document.getElementById("lName");
    var lnameError = document.getElementById("lName_error");

    //איפוס
    lnameError.innerHTML = "";
    lname.style.borderColor = "";

    if (lname.value.length == 0) {
        lnameError.innerHTML = "חסר שם משפחה!";
        lname.style.borderColor = "Red";
        return false;
    }

    return true;
}

function emailOk() {

    var email = document.getElementById("uEmail");
    var emailError = document.getElementById("email_error");

    //איפוס
    emailError.innerHTML = "";
    email.style.borderColor = "";

    if (email.value.length == 0) {
        emailError.innerHTML = "חסר אימייל!";
        email.style.borderColor = "Red";
        return false;
    }

    return true;
}

function passwordOk() {

    var password = document.getElementById("uPass");
    var passwordError = document.getElementById("password_error");

    //איפוס
    passwordError.innerHTML = "";
    password.style.borderColor = "";

    if (password.value.length == 0) {
        passwordError.innerHTML = "חסרה סיסמה";
        password.style.borderColor = "Red";
        return false;
    }

    return true;
}

function confirmPasswordOk() {

    var confirmPassword = document.getElementById("confirmPassword");
    var password = document.getElementById("uPass");

    if (confirmPassword.value.length == 0) {
        alert("חסר אימות סיסמה!");
        confirmPassword.style.borderColor = "Red";
        return false;
    }

    if (confirmPassword.value != password.value) {
        alert("הסיסמאות אינן תואמות!");
        confirmPassword.style.borderColor = "Red";
        return false;
    }

    return true;
}

function phoneOk() {

    var phone = document.getElementById("uMobile");
    var phoneError = document.getElementById("phone_error");

    //איפוס
    phoneError.innerHTML = "";
    phone.style.borderColor = "";

    if (phone.value.length == 0) {
        phoneError.innerHTML = "חסר טלפון!";
        phone.style.borderColor = "Red";
        return false;
    }

    if (phone.value.length != 7) {
        phoneError.innerHTML = "חסר ספרות!";
        phone.style.borderColor = "Red";
        return false;
    }

    return true;
}
