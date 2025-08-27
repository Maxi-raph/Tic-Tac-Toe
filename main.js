const cells = document.querySelectorAll('.cell')
const player = document.querySelector('.user')
const resetBtn = document.querySelector('.btn')
let count = 0
let xmoves = []
let ymoves = []
let gameover = false
const wincombos = [
  [0, 1, 2],
  [3, 4, 5], 
  [6, 7, 8], 
  [0, 3, 6],  
  [1, 4, 7], 
  [2, 5, 8], 
  [0, 4, 8], 
  [2, 4, 6] 
];
let choice = '♣️'
player.textContent = `Player ${choice}'s turn`
function getMoves(index) {
  choice == '♣️' ? xmoves.push(index) : ymoves.push(index)
}
function updateChoice(cell) {
   if (cell.textContent.trim() == '') {
     count++
     cell.textContent = choice
     choice = choice == '♣️' ? '♦️' : '♣️'
  player.textContent = `Player ${choice}'s turn`
   }
}

function checkWin(arg = []) {
 return wincombos.find(combos =>combos.every(combo => arg.includes(combo)
    )
  )
}
function highlight(array = []) {
  array.forEach(arr =>{
    cells[arr].classList.add('win')
  })
}

cells.forEach((cell,i)=> {
  cell.addEventListener('click',() =>{
    if(gameover)return
    getMoves(i)
    updateChoice(cell)
   let xWin = checkWin(xmoves)
   let yWin = checkWin(ymoves)
    if (xWin) {
      player.textContent = `Player ♣️ wins 🎉`
      gameover = true
      highlight(xWin)
    } else if (yWin) {
      player.textContent = `Player ♦️ wins 🎉`
      gameover = true
      highlight(yWin)
    } else if (count == 9) {
      gameover = true
      player.textContent = `It's a tie 🤧`
    } 
  })
})

resetBtn.addEventListener('click', ()=>{
  cells.forEach(cell =>{
    cell.textContent = ''
    cell.classList.remove('win')
})
  count = 0
  xmoves = []
  ymoves = []
  gameover = false
  choice = '♣️'
  player.textContent = `Player ${choice}'s turn`
})
