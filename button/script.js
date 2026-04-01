const buttonClick = document.getElementById('btnClick')
const bodySection = document.body /*document.querySelector('.body');*/
const backgroundColor = getRandomColor();
    
function getRandomColor() {
  const colors = [
    '#8ffe09',
    '#fef309',
    '#1A5AD7',
    '#fe098f', 
    '#E6E6E6'
  ]
   return colors[Math.floor(Math.random() * colors.length)];
}
buttonClick.addEventListener('click', () => {
bodySection.style.backgroundColor = getRandomColor();
})