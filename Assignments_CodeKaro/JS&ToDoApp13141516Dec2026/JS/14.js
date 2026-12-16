// Predict the output: [1,2,3,4,5].slice(1, 1), [1,2,3,4,5].slice(2), [1,2,3,4,5].slice(-3, -1).
//[1,2,3,4,5].slice(1,1)=[] empty array bcz start and end point is same
//[1,2,3,4,5].slice(2)=[3,4,5]   correct
//[1,2,3,4,5].slice(-3,-1)=2,3  wrong last element is -1 so here it is 5 and -3 is 3 so [3,4]
