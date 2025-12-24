let display = document.getElementById("display");
display.value = 0;
function appendVal(value) {
  console.log(value, " <----->", display.value);

  if (display.value == 0 || display.value == "Invalid") {
    clearValue();
  }
  display.value = display.value + value;
}

function clearValue() {
  display.value = "";
}

function removeLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (err) {
    display.value = "Invalid";
    console.log(err);
  }
}
