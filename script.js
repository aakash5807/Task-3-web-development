// Slider
let images = [
  "https://picsum.photos/600/300?1",
  "https://picsum.photos/600/300?2",
  "https://picsum.photos/600/300?3"
];

let index = 0;

function next(){
  index = (index+1)%images.length;
  document.getElementById("slider").src = images[index];
}

function prev(){
  index = (index-1+images.length)%images.length;
  document.getElementById("slider").src = images[index];
}

// Quiz
let quiz = [
  {q:"What is HTML?", options:["Markup Language","Programming Language"], answer:0},
  {q:"CSS is used for?", options:["Styling","Database"], answer:0}
];

let current=0;
let score=0;

function loadQuiz(){
  document.getElementById("question").innerText = quiz[current].q;
  let optHTML="";
  quiz[current].options.forEach((opt,i)=>{
    optHTML += `<button onclick="check(${i})">${opt}</button>`;
  });
  document.getElementById("options").innerHTML = optHTML;
}

function check(i){
  if(i===quiz[current].answer) score++;
  current++;
  if(current<quiz.length){
    loadQuiz();
  } else {
    document.getElementById("score").innerText="Score: "+score;
    document.getElementById("options").innerHTML="";
  }
}

loadQuiz();

// API
function getJoke(){
  fetch("https://official-joke-api.appspot.com/random_joke")
  .then(res=>res.json())
  .then(data=>{
    document.getElementById("joke").innerText=
    data.setup + " - " + data.punchline;
  });
}