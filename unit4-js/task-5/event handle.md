# Event Handling Basics

## Description
Events allow interaction with users.

## Example
```js
const btn = document.getElementById("btn");

btn.onclick = function() {
  alert("Button Clicked");
};