

const buttonElement = document.querySelector('button');
const headingElement = document.querySelector('h1');
const inputElement = document.querySelector('input');

document.addEventListener('DOMContentLoaded', () => {

  inputElement.value = window.localStorage.getItem('cityName');
  headingElement.innerText = inputElement.value;
});

buttonElement.addEventListener('click', (e) => {

  e.preventDefault();

  headingElement.innerText = inputElement.value;

  window.localStorage.setItem('cityName', inputElement.value);
});

