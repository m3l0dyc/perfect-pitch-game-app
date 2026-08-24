//variables/lists used
var userChoice=0;
var indexValue = (randomNumber(1,12));
var playCount = 0;
var lastIndex = indexValue;
var listSounds = ["placeholder", "assets/note c.mp3", "assets/note c sharp.mp3", "assets/note d.mp3", "assets/note d sharp.mp3", "assets/note e.mp3", "assets/note f.mp3", "assets/note f sharp.mp3", "assets/note g.mp3", "assets/note g sharp.mp3", "assets/note a .mp3", "assets/note a sharp.mp3", "assets/note b.mp3"];
var listScores =[];
var listCorrectAnswers =[];
var listUserChoices =[];

//reset on the 'next' or 'new game' button, and depending on type of reset, the parameter 'new game' clears more values
function reset(typeReset) {
 if (typeReset=="new game") {
    clearList(listScores);
    clearList(listCorrectAnswers);
    clearList(listUserChoices);
    playCount = 0;
    hideElement("newGame");
    hideElement("userWin");
  }
  indexValue=(randomNumber(1,12));
  while (indexValue==lastIndex) {
    indexValue=(randomNumber(1,12));
  }
  lastIndex = indexValue;
  userChoice=0;
  hideElement("resultArea");
  displayInstructions("Instructions: Click the 'Play Note' button again!");
}

//updates and stores data from questions and answers
function updateLists(){
  appendItem(listCorrectAnswers, indexValue);
  appendItem(listUserChoices, userChoice);
}

//functions that update text areas with the parameters received
function displayResults(results) {
  setText("resultArea", results);
  showElement("resultArea");
}
function displayInstructions(instructions) {
  setText("textInstructions", instructions);
}

//function that clears lists
function clearList(typeList) {
  for (var i = playCount-1; i >= 0; i--) {
    removeItem(typeList, i);
  }
}

//The 'Click to Start' button switches from the introduction screen to the play screen
onEvent("startButton", "click", function( ) {
  setScreen("screenPlay");
});

//The 'Play Note' button plays the sound from the list listSounds
onEvent("buttonPlayNote", "click", function( ) {
  playSound(listSounds[indexValue]);
  displayInstructions("Instructions: Choose a number corresponding to the notes in the dropdown below.");
});

//User input from the dropdown updates 'userChoice' variable
onEvent("dropdown", "change", function( ) {
  userChoice = getText("dropdown");
}); 

//'Next' Button
onEvent("buttonNext", "click", function( ){
  reset("next");
});

//'New Game' Button
onEvent("newGame", "click", function( ){
  reset("new game");
});

//Updating user's score and statistics window when user reaches goal (3)
var score = 0;
function updateScore() {
if (indexValue==userChoice) {
    score=score+1;
  }
if (score==3) {
  score=0;
  showElement("userWin");
  setText("userWin", "You win! Here are your stats:" + "\n" + "It took you " + playCount + " tries." + "\n" + "Correct answers: " + listCorrectAnswers + "\n" + "Your answers: " + listUserChoices + "\n" + listScores + "\n" + "Score: " + (3/playCount)*100 + "% correct!" + "\n" + "If you would like to continue, click the 'New Game' button.");
  showElement("newGame");
  displayInstructions("You win! If you would like to continue, click the 'New Game' button.");
}
setText("areaScore", "Goal: " + score + "/3");
}

//The 'Submit' button displays results
onEvent("resultButton", "click", function( ) {
  stopSound();
  playCount = playCount+1;
  if (indexValue==userChoice) {
    displayResults("You're correct! Good job! It is indeed " + userChoice + "!");
    appendItem(listScores, " correct");
  } 
  else if (indexValue!=userChoice) {
    displayResults("You're incorrect! Instead of " + userChoice + ", it was actually " + indexValue + ".");
    appendItem(listScores, " wrong");
  }
  updateLists();
  displayInstructions("Instructions: Click the 'next' button.");
  updateScore();
});
