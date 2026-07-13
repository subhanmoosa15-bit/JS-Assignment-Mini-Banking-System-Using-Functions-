
var balance = 0;
var history = [];
var choice;

while (choice != 5) {

    choice = prompt(
        "1. Deposit\n" +
        "2. Withdraw\n" +
        "3. Check Balance\n" +
        "4. Transaction History\n" +
        "5. Exit\n\n" +
        "Enter your choice:"
    );

    // Deposit
    if (choice == 1) {
        var amount = Number(prompt("Enter deposit amount:"));

        balance = balance + amount;
        history.push("Deposited: " + amount);

        console.log("Deposit Successful");
    }

    // Withdraw
    else if (choice == 2) {
        var amount = Number(prompt("Enter withdraw amount:"));

        if (amount <= balance) {
            balance = balance - amount;
            history.push("Withdraw: " + amount);

            console.log("Withdraw Successful");
        }
        else {
            console.log("Insufficient Balance");
        }
    }

    // Check Balance
    else if (choice == 3) {
        console.log("Current Balance: " + balance);
    }

    // Transaction History
    else if (choice == 4) {
        console.log("Transaction History:");
        console.log(history);
    }

    // Exit
    else if (choice == 5) {
        console.log("Thank You");
    }

    else {
        console.log("Invalid Choice");
    }
}