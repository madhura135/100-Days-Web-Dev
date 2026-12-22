// Leaderboard: Given an array 
// of scores, show the top 3 using slice, then merge it with a second leaderboard using spread.


let scores =[10,23,25,67,80];
let secondLeaderboard =[77,50,87]; // A separate second leaderboard

// Grab the top 3 (assuming ascending order)
let topScores = scores.slice(-3);

// Merge with the second leaderboard
let leaderBoard = [...topScores, ...secondLeaderboard];

console.log(leaderBoard); // [25, 67, 80, 90, 95, 100]
