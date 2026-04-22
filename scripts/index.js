
//DOM Elements
const optionsRating = document.querySelector('.options-rating');
const finalRating = document.querySelector('.final-rating');
const scoreOne = document.querySelector('.one');
const scoreTwo = document.querySelector('.two');
const scoreThree = document.querySelector('.three');
const scoreFour = document.querySelector('.four');
const scoreFive = document.querySelector('.five');
const scores = [scoreOne, scoreTwo, scoreThree, scoreFour, scoreFive];

//Variables

//Funciones
scores.forEach(score => {
    score.addEventListener('click', (e) => { 
        e.target.style.background = 'var(--orange)';
        e.target.style.color = 'black';
    })
})