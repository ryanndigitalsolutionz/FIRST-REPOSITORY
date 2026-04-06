function createLoginTracker(userInfo) {
  let attemptCount = 0;
  let isLocked = false;

  // Inner arrow function
  return (passwordAttempt) => {
    if (isLocked) {
      return "Account is locked. Too many failed attempts.";
    }

    attemptCount++;

    // Check password
    if (passwordAttempt === userInfo.password) {
      attemptCount = 0; // reset on success
      return `Welcome ${userInfo.username}!`;
    } else {
      if (attemptCount >= 3) {
        isLocked = true;
        return "Account locked after 3 failed attempts.";
      }
      return `Incorrect password. Attempts left: ${3 - attemptCount}`;

    }
  };
}

const user = createLoginTracker({
  username: "user1",
  password: "password123"
});

console.log(user("wrong"));     // 2 left
console.log(user("wrong"));     // 1 left
console.log(user("wrong"));     // locked
console.log(user("password123")); // still locked