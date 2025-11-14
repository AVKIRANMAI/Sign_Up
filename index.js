// index.js

function signup(userName) {
  // Predefined list of already registered users
  let registeredUsers = ["kiran", "teja", "ram", "sita"];

  // Check if user exists
  if (registeredUsers.includes(userName)) {
    return "User Already Registered, Please Login";
  }

  // If not present, add the new user
  registeredUsers.push(userName);
  return "Signup Successful, Please Login";
}

// TEST OUTPUTS
console.log(signup("kiran")); // Already registered
console.log(signup("john"));  // Signup successful
console.log(signup("teja"));  // Already registered
console.log(signup("newUser")); // Signup successful

module.exports = signup;
