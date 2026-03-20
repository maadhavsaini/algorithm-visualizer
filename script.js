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
async function selectionSort() {
  for (let i = 0; i < array.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < array.length; j++) {
      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    let temp = array[i];
    array[i] = array[minIndex];
    array[minIndex] = temp;

    render();
    await new Promise(resolve => setTimeout(resolve, 50));
  }
}
async function insertionSort() {
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;

    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      j--;

      render();
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    array[j + 1] = key;
    render();
  }
}
async function mergeSortWrapper() {
  array = await mergeSort(array);
  render();
}
async function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  let mid = Math.floor(arr.length / 2);
  let left = await mergeSort(arr.slice(0, mid));
  let right = await mergeSort(arr.slice(mid));

  return await merge(left, right);
}

async function merge(left, right) {
  let result = [];

  while (left.length && right.length) {
    if (left[0] < right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }

    array = result.concat(left, right);
    render();
    await new Promise(resolve => setTimeout(resolve, 50));
  }

  return result.concat(left, right);
}
async function quickSortWrapper() {
  await quickSort(0, array.length - 1);
  render();
}
async function quickSort(low, high) {
  if (low < high) {
    let pi = await partition(low, high);

    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}

async function partition(low, high) {
  let pivot = array[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;

      [array[i], array[j]] = [array[j], array[i]];
      render();
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  render();
  return i + 1;
}
function stalinSort() {
  let newArray = [array[0]];

  for (let i = 1; i < array.length; i++) {
    if (array[i] >= newArray[newArray.length - 1]) {
      newArray.push(array[i]);
    }
    // else: element is "removed"
  }

  array = newArray;
  render();
}