
//DOM Elements
const optionsRating = document.querySelector('.options-rating');
const finalRating = document.querySelector('.final-rating');
const button = document.querySelector('button');
const scoreOne = document.querySelector('.one');
const scoreTwo = document.querySelector('.two');
const scoreThree = document.querySelector('.three');
const scoreFour = document.querySelector('.four');
const scoreFive = document.querySelector('.five');
const scores = [scoreOne, scoreTwo, scoreThree, scoreFour, scoreFive];
const finalNote = document.querySelector('span');

//Variables
let note;

//Funciones
scores.forEach(score => {
    score.addEventListener('click', (e) => { 
        e.target.classList.toggle('selected');
        note = parseInt(e.target.dataset.value);
       scores.forEach(element => {
        if(element.classList[1] !== e.target.classList[1]){
            element.classList.remove('selected');
        }
    })
})})

function submitNote() {
    const isNote = scores.some(score => {
        return score.classList.contains('selected')
    })
    if(isNote) {
        optionsRating.classList.add('invisible');
        finalRating.classList.remove('invisible');
        finalNote.textContent = note;
    }
}

