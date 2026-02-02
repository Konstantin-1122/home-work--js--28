export function setupCounter(element) {
  let counter = 0
  const setCounter = (count) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
 const app = document.getElementById('app');
const btn = document.getElementById('click');;
btn.addEventListener('click', () => {
  app.textContent = "You clicked the button!";
  btn.textContent = "Super!";
});