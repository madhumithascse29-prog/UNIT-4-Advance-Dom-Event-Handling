# Form Validation

## Description
Validates form before submission.

## Example
```js
if (name === "") {
  e.preventDefault();
  alert("Name required");
}