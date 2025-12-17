
// This function is to captialize the first letter of a string
function capitalize(str) {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1); // is there a better way than slice
}

// This function is to reverse the characters in a string
function reverse(str) {
  if (!str || typeof str !== 'string') return '';
  return str.split('').reverse().join('');
}

// This function is to see if a string exists within a string
function contains(str, substr) {
  if (!str || typeof str !== 'string' || !substr || typeof substr !== 'string') return false;
  return str.includes(substr);
}

// Export the functions
module.exports = { capitalize, reverse, contains };