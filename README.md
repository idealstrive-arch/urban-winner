# Random Joke Generator 🎭

A multi-platform joke generator that fetches random jokes from the [Official Joke API](https://official-joke-api.appspot.com/).

## Features

✅ **Multiple Implementations**
- Node.js/JavaScript
- Python
- Interactive Web Interface (HTML/CSS/JavaScript)

✅ **Joke Categories**
- Random jokes
- General jokes
- Programming jokes
- Knock-knock jokes

✅ **Error Handling** - Graceful error messages and recovery
✅ **Async/Await** - Modern asynchronous code
✅ **Zero Dependencies** - Web version works without any setup

## Installation

### JavaScript/Node.js

**Requirements:** Node.js 14+ (or Node.js 16+ with native fetch)

```bash
# Install dependencies (for Node < 18)
npm install node-fetch

# Run the generator
node joke-generator.js
```

### Python

**Requirements:** Python 3.6+

```bash
# Install dependencies
pip install requests

# Run the generator
python joke_generator.py

# Run with specific joke type
python joke_generator.py programming
python joke_generator.py general
python joke_generator.py knock-knock
```

### Web Interface

Simply open `joke-generator.html` in any modern web browser.

```bash
# Option 1: Direct file open
open joke-generator.html

# Option 2: Using Python's built-in server
python -m http.server 8000
# Then visit http://localhost:8000/joke-generator.html

# Option 3: Using Node.js http-server
npx http-server
```

## Usage

### JavaScript

```javascript
const { getRandomJoke, getJokesByType } = require('./joke-generator.js');

// Get a random joke
getRandomJoke().then(joke => {
  console.log(joke.setup);
  console.log(joke.punchline);
});

// Get jokes by type
getJokesByType('programming').then(jokes => {
  jokes.forEach(joke => {
    console.log(`${joke.setup} - ${joke.punchline}`);
  });
});
```

### Python

```python
from joke_generator import get_random_joke, get_jokes_by_type, display_joke

# Get a random joke
joke = get_random_joke()
display_joke(joke)

# Get jokes by type
jokes = get_jokes_by_type('programming', count=10)
```

## API Reference

### Official Joke API Endpoints

- **Random Joke**: `GET https://official-joke-api.appspot.com/random_joke`
- **Jokes by Type**: `GET https://official-joke-api.appspot.com/jokes/{type}/random?count={count}`
- **Available Types**: `general`, `programming`, `knock-knock`

### Response Format

```json
{
  "type": "general",
  "setup": "What do you call a fake noodle?",
  "punchline": "An impasta.",
  "id": 1
}
```

## Available Joke Types

| Type | Description | Example |
|------|-------------|----------|
| `general` | Clean, family-friendly jokes | Various topics |
| `programming` | Developer and coding jokes | Programming languages, bugs |
| `knock-knock` | Classic knock-knock jokes | Interactive format |
| `random` | Any random joke | Mixed |

## Examples

### Get 5 Programming Jokes (Node.js)

```bash
node -e "const j = require('./joke-generator.js'); j.getJokesByType('programming').then(j.displayJokes)"
```

### Get 10 General Jokes (Python)

```bash
python -c "from joke_generator import *; jokes = get_jokes_by_type('general', 10); display_jokes(jokes)"
```

## Web Interface Features

- 🎨 Beautiful gradient UI
- 📱 Fully responsive design
- ⚡ Instant joke loading
- 🎯 Category selection dropdown
- 🔄 Multiple fetch methods
- ⚠️ Error handling with user feedback

## Error Handling

All implementations include comprehensive error handling:

```javascript
// JavaScript
try {
  const joke = await getRandomJoke();
} catch (error) {
  console.error('Failed to fetch joke:', error.message);
}
```

```python
# Python
try:
    joke = get_random_joke()
except requests.exceptions.RequestException as error:
    print(f'Error: {error}')
```

## Performance Notes

- API responses are typically < 100ms
- No authentication required
- Rate limiting: Reasonable limits apply (generally 1000+ requests/hour)
- Results are cached by browser/client (optional)

## Customization

### Adding New Joke Types

The API supports custom joke types. Modify the code:

```javascript
// Add your own type
getJokesByType('your-custom-type')
```

### Styling the Web Version

Edit the `<style>` section in `joke-generator.html` to customize:
- Colors
- Fonts
- Layout
- Animations

## Troubleshooting

### Node.js: "fetch is not defined"
- Install `node-fetch`: `npm install node-fetch`
- Or use Node.js 18+

### Python: "No module named 'requests'"
- Install requests: `pip install requests`

### Web version: CORS errors
- The Official Joke API allows CORS requests
- If errors persist, check your browser console

### No jokes loading
- Check internet connection
- Verify the API is up: https://official-joke-api.appspot.com/random_joke
- Check browser console for errors (F12)

## License

Free to use. API provided by [Official Joke API](https://github.com/15Dkp/official_joke_api).

## Contributing

Feel free to:
- Add more joke categories
- Improve error handling
- Add caching
- Create additional language implementations
- Enhance the UI

## Author

Created by: idealstrive-arch

---

**Want more jokes?** Run the generator again! 😂
