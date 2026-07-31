
// Problem 1: Match Winner
function matchWinner(teamAGoals, teamBGoals) {
  if (typeof teamAGoals !== 'number' || typeof teamBGoals !== 'number') {
    return "Invalid";
  }

  if (teamAGoals > teamBGoals) {
    return "Team A";
  } else if (teamBGoals > teamAGoals) {
    return "Team B";
  } else {
    return "Draw";
  }
}

// Problem 2: Elevator Weight Safety Checker
function isElevatorSafe(weights) {
  if (Array.isArray(weights) === false) {
    return "Invalid";
  }

  let motOjon = 0;
  for (let i = 0; i < weights.length; i++) {
    motOjon = motOjon + weights[i];
  }

  if (motOjon <= 400) {
    return true;
  } else {
    return false;
  }
}

// Problem 3: AI Token Cost Calculator
function calculateAICost(tokensUsed) {
  if (typeof tokensUsed !== 'number' || tokensUsed < 0) {
    return "Invalid";
  }

  if (tokensUsed <= 500) {
    return 0;
  }

  let bakiToken = tokensUsed - 500;
  let koitiGroup = Math.ceil(bakiToken / 100);
  let motTk = koitiGroup * 5;
  
  return motTk;
}

// Problem 4: Top Rated Restaurant Finder
function topRatedRestaurant(restaurants) {
  if (Array.isArray(restaurants) === false || restaurants.length === 0) {
    return "Invalid";
  }

  let boroRestaurant = restaurants[0];

  for (let i = 1; i < restaurants.length; i++) {
    if (restaurants[i].rating > boroRestaurant.rating) {
      boroRestaurant = restaurants[i];
    }
  }

  let nam = boroRestaurant.name;
  return nam.toUpperCase();
}

// Problem 5: Debugging Challenge: API Response Time Monitor
function averageResponseTime(times) {
  if (Array.isArray(times) === false || times.length === 0) {
    return "Invalid";
  }

  let totalSomoy = 0;
  for (let i = 0; i < times.length; i++) {
    if (typeof times[i] !== 'number') {
      return "Invalid";
    }
    totalSomoy = totalSomoy + times[i];
  }

  let gor = totalSomoy / times.length;
  return gor;
}