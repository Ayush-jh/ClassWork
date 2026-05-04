const createBtn = document.createElement('button');
createBtn.textContent = 'Click Me';
document.body.appendChild(createBtn);

createBtn.addEventListener('click', () => {
  alert('Msg Liked');
});