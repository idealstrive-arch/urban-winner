// Random Joke Generator using Official Joke API
// API: https://official-joke-api.appspot.com/

const fetch = require('node-fetch'); // For Node.js versions < 18

/**
 * Fetch a random joke from the Official Joke API
 * @returns {Promise<Object>} Joke object with setup and punchline
 */
async function getRandomJoke() {
  try {
    const response = await fetch(
      'https://official-joke-api.appspot.com/random_joke'
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const joke = await response.json();
    return joke;
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    throw error;
  }
}

/**
 * Fetch jokes of a specific type
 * @param {string} type - Type of joke (general, knock-knock, programming)
 * @returns {Promise<Array>} Array of jokes
 */
async function getJokesByType(type = 'general') {
  try {
    const response = await fetch(
      `https://official-joke-api.appspot.com/jokes/${type}/random?count=5`
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const jokes = await response.json();
    return jokes;
  } catch (error) {
    console.error('Error fetching jokes:', error.message);
    throw error;
  }
}

/**
 * Display a joke in a formatted way
 * @param {Object} joke - Joke object
 */
function displayJoke(joke) {
  console.log('\n' + '='.repeat(60));
  console.log('🎭 JOKE OF THE DAY 🎭');
  console.log('='.repeat(60));
  console.log(`\n📝 ${joke.setup}\n`);
  console.log(`😂 ${joke.punchline}\n`);
  console.log('='.repeat(60) + '\n');
}

/**
 * Display multiple jokes
 * @param {Array} jokes - Array of joke objects
 */
function displayJokes(jokes) {
  console.log('\n' + '='.repeat(60));
  console.log('🎭 JOKE COLLECTION 🎭');
  console.log('='.repeat(60));

  jokes.forEach((joke, index) => {
    console.log(`\n[${index + 1}] ${joke.setup}`);
    console.log(`    → ${joke.punchline}`);
  });

  console.log('\n' + '='.repeat(60) + '\n');
}

/**
 * Main function - Get and display a random joke
 */
async function main() {
  console.log('🚀 Loading a random joke...\n');

  try {
    const joke = await getRandomJoke();
    displayJoke(joke);
  } catch (error) {
    console.error('Failed to get joke:', error.message);
  }
}

/**
 * Alternative: Get multiple jokes by type
 */
async function mainByType() {
  console.log('🚀 Loading programming jokes...\n');

  try {
    const jokes = await getJokesByType('programming');
    displayJokes(jokes);
  } catch (error) {
    console.error('Failed to get jokes:', error.message);
  }
}

// Export functions for use as a module
module.exports = {
  getRandomJoke,
  getJokesByType,
  displayJoke,
  displayJokes
};

// Run if executed directly
if (require.main === module) {
  main();
  // Uncomment to see jokes by type instead:
  // mainByType();
}
