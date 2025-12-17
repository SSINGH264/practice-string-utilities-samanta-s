const { capitalize, reverse, contains } = require('./stringUtils');

// Testing capitalize function

console.log(capitalize('hello')); 
console.log(capitalize('world'));   
console.log(capitalize('12345'));          // nothing to capitalize in the number
console.log(capitalize(''));               // empty string

// Testing reverse function
console.log(reverse('chrysanthemum')); 
console.log(reverse(''));           //returns empty string
console.log(reverse('rose')); 
console.log(reverse(undefined));    //returns empty string
console.log(reverse(54321));        //returns empty string
console.log(reverse('poinsettia')); 

// Test contains function
console.log(contains('pumpkin', 'pump'));
console.log(contains('constellation', 'venus')); 
console.log(contains('', 'star'));
console.log(contains('permission', 'mission')); 