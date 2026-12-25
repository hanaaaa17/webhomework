function withdrawCash() {

var amount = Number(document.getElementById("amount").value);
var balance = 1700;

if (amount <= 0 || !Number.isInteger(amount)) {
    document.getElementById("result").innerHTML =
        "Please enter a valid amount.";
    return;
}

if (amount > balance) {
    document.getElementById("result").innerHTML =
        "Insufficient balance!";
    return;
}

var remaining = amount;

var note_500 = Math.floor(remaining / 500);
remaining %= 500;
var note_200 = Math.floor(remaining / 200);
remaining %= 200;
var note_100 = Math.floor(remaining / 100);
remaining %= 100;
var note_50 = Math.floor(remaining / 50);
remaining %= 50;
var note_20 = Math.floor(remaining / 20);
remaining %= 20;
var note_10 = Math.floor(remaining / 10);

document.getElementById("result").innerHTML =
    "500 Dollar Bills: " + note_500 + "<br>" +
    "200 Dollar Bills: " + note_200 + "<br>" +
    "100 Dollar Bills: " + note_100 + "<br>" +
    "50 Dollar Bills: " + note_50 + "<br>" +
    "20 Dollar Bills: " + note_20 + "<br>" +
    "10 Dollar Bills: " + note_10 + "<br><br>" +
    "Remaining Balance: $" + (balance - amount);
}