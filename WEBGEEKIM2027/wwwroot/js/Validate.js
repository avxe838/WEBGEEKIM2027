function fnameOK() {
    return true;
}

function lnameOK() {
    return true;
}

function validate() {
    var fname = fnameOK(); // בדיקת שם פרטי
    var lname = lnameOK(); // בדיקת שם משפחה

    var result = fname && lname;

    // Debug Mode
    if (result)
        alert("Validation OK");
    return false;
}