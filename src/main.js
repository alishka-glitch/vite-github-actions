import './style.css'

const button = document.querySelector('#update-button')
const message = document.querySelector('#message')

button.addEventListener('click', () => {
  message.textContent = 'Всё работает! Сайт готов к обновлению.'
  button.classList.add('is-checked')
})
