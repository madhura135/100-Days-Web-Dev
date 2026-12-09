// Write a function addScore(scores, newScore) that adds a score to the end of an array and returns the new length.

let scores=[1,0,2,4];
function addScore(scores, newScore){
    console.log("score before psuh: "+scores);
    let length=scores.push(newScore);
    console.log(`Length of the array after push : ${length}`);
    console.log("Score array after push: "+scores);

}
addScore(scores,6)