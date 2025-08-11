# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![](./Website_snapshot.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid

### What I learned

I wanted to further solidify my understanding of how asynchronous programming works in JS. I noticed that this challenge has a local json file. At first, I was kind of thinking to just use the JSON object to convert the file and use that data normally, but I found an opportunity to practice async/await in this project.

So what I did was, I treat the local json file as if it was a third party API, then I use the async/await to create and consume that promise that was created from async/await. This was not a breeze, I had a hard time creating the promise because there were tons of ways of making a promise not just with async/await but with the constructor function Promise.

At the end though, I decided to use the async/await as it was the modern way of creating a promise (even if it was a syntactic sugar from the then, catch, and finally method).

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
