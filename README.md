# Word Counter CLI Tool

A Node.js command-line tool that counts the number of words in a text file using the commander library

---

## Usage

Run: npm run count -- <fileName>

Example: npm run count -- a.txt

Output: Found 43 words in "a.txt"

(Run direct without npm script: node index.js count <fileName>)

## Setup

Install dependencies:

    npm install commander

## Tech Used:

- Node.js
- Commander.js => for CLI interface
- File System (fs) => module to read files
