//Part 4: Extra 🌶️🌶️🌶️
// Logs every element of an array
function logger(array: number[]): void {
    array.forEach(item => console.log(item));
  }
  
  // Converts Fahrenheit > Celsius
  function toCelsius(temperatures: number[]): number[] {
    return temperatures.map(temp => (temp - 32) * (5 / 9));
  }
  
  // Returns temperatures above a (Fahrenheit)
  function hottestDays(temperatures: number[], threshold: number): number[] {
    return temperatures.filter(temp => temp > threshold);
  }
  
  // Logs hottest days in Celsius
  function logHottestDays(temperatures: number[], threshold: number): void {
    const hottest = hottestDays(temperatures, threshold); // filter F
    const hottestCelsius = toCelsius(hottest); // convert to C
    logger(hottestCelsius); // log in C
  }

  // Example usage with Array Iterations
  const temperatures = [32, 68, 86, 95, 104, 50, 77];
  const threshold = 75;
  
  // Using forEach to log original temperatures
  console.log('Original temperatures (Fahrenheit):');
  temperatures.forEach((temp, index) => {
    console.log(`  Day ${index + 1}: ${temp}°F`);
  });
  
  // Using filter to get hottest days
  const hottestFahrenheit = temperatures.filter(temp => temp > threshold);
  console.log('\nHottest days (Fahrenheit):', hottestFahrenheit);
  
  // Using map to convert hottest days to Celsius
  const hottestCelsius = hottestFahrenheit.map(temp => {
    const celsius = (temp - 32) * (5 / 9);
    return parseFloat(celsius.toFixed(2));
  });
  console.log('Hottest days (Celsius):', hottestCelsius);
  
  // Using forEach to log each hottest day in Celsius
  console.log('\nLogging hottest days in Celsius:');
  hottestCelsius.forEach((temp, index) => {
    console.log(`  Day ${index + 1}: ${temp}°C`);
  });
  
  // Using the combined function
  console.log('\nUsing logHottestDays function:');
  logHottestDays(temperatures, threshold);