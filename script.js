function validateForm() {
    var x = document.forms["myForm"]["fname"].value;
    if (x == "") {
        alert("Name must be filled out");
        return false;
    }
}

function fun()
{
    var inp = document.getElementById("id");

    if (!inp.checkValidity())
    {
        document.getElementById("res").innerHTML = inp.ValidationMessage;
    }
    else
    {
        document.getElementById("res").innerHTML = "Input OK";
    }
}