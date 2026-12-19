// Create a defaultSettings object and a userSettings object. 
// Merge them so the user's choices override the defaults but missing settings fall back to defaults.

let defaultSettings={theme:'coco',color:'blue',screenTime:300};
let userSettings={color:'pink',theme:'pinky'};

let settings={...defaultSettings,...userSettings};

console.log(settings);
