function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const unit = document.getElementById("unit").value;
  const result = document.getElementById("result");

  if (isNaN(temp)) {
    result.innerHTML = "Please enter a valid number";
    return;
  }

  let c, f, k;

  if (unit === "celsius") {
    c = temp;
    f = (temp * 9/5) + 32;
    k = temp + 273.15;
  } 
  else if (unit === "fahrenheit") {
    c = (temp - 32) * 5/9;
    f = temp;
    k = c + 273.15;
  } 
  else if (unit === "kelvin") {
    c = temp - 273.15;
    f = (c * 9/5) + 32;
    k = temp;
  }

  result.innerHTML = `
    <p>Celsius: ${c.toFixed(2)} °C</p>
    <p>Fahrenheit: ${f.toFixed(2)} °F</p>
    <p>Kelvin: ${k.toFixed(2)} K</p>
  `;
}
