function printImporting() {
  console.log("Importing");
}

function checkAge(age) {
  if (age >= 18) {
    console.log("You are not underage");
  } else {
    console.log("You are underage");
  }
}

function countdown(start, end) {
  for (let i = start; i >= end; i--) {
    console.log(i);
  }
}

function handlePress() {
  console.log("Button was pressed!");
}

printImporting();
checkAge(20);
countdown(5, 1);

