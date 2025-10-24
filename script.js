function convert() {
  const celsius = parseFloat(document.getElementById('celsius').value);
  if (isNaN(celsius)) {
    document.getElementById('result').innerText = "Please enter a valid number";
    return;
  }
  const fahrenheit = (celsius * 9/5) + 32;
  const kelvin = celsius + 273.15;
  document.getElementById('result').innerHTML = `
    ${celsius}°C = ${fahrenheit.toFixed(2)}°F<br>
    ${celsius}°C = ${kelvin.toFixed(2)}K
  `;
}
