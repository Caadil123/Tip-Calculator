const calculatebtn = document.getElementById("calculate");
const billinput = document.getElementById("bill");
const tipinput = document.getElementById("Tip");
const totalspan = document.getElementById('total')



function calculateTotal() {
  const billVal = parseFloat(billinput.value);
  const tipVal = parseFloat(tipinput.value);

  if (billVal === "" || tipVal === "") {
    alert("Please enter the values!");
  } else {
    let total = billVal + (billVal * tipVal/ 100 );
    totalspan.innerText= '$'+total.toFixed(2);
  }
}

calculatebtn.addEventListener("click", calculateTotal);
