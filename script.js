let array = [];

// Generate random array
function generateArray() {
  array = [];

  for (let i = 0; i < 50; i++) {
    array.push(Math.floor(Math.random() * 300) + 10);
  }

  render();
}

// Render bars on screen
function render() {
  const bars = document.getElementById("bars");
  bars.innerHTML = "";

  for (let i = 0; i < array.length; i++) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = array[i] + "px";
    bars.appendChild(bar);
  }
}

// Bubble Sort with visualization
async function bubbleSort() {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {

      if (array[j] > array[j + 1]) {
        // Swap values
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;

        // Update UI
        render();

        // Delay for visualization
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }
  }
}