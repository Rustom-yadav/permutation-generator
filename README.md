# Permutation Generator

**Repository:** [click here](https://github.com/Rustom-yadav/permutation-generator)

A simple JavaScript utility that generates all unique permutations of a given string.

## Description

This project provides a `permuteString()` function that recursively computes every distinct permutation of the input string. Duplicate characters are handled so that repeated letters do not produce duplicate permutations.

## Usage

Run the script with Node.js:

```bash
node script.js
```

### Example

```javascript
const { permuteString } = require('./script.js'); // if exported

permuteString("cat");   // ["cat", "cta", "act", "atc", "tca", "tac"]
permuteString("hello"); // unique permutations of "hello"
permuteString("p");     // ["p"]
```

The default `script.js` runs a few sample inputs and logs the results to the console.

## How It Works

- Uses recursion with a `prefix` and remaining string.
- Tracks used characters in the current branch to avoid duplicate permutations when the string has repeated letters.
- Builds each permutation by picking one character at a time and recursing on the rest.

## Requirements

- [Node.js](https://nodejs.org/) (any recent LTS version)

## License

MIT — see [LICENSE](LICENSE) for details.
