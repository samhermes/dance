# Dance

Dance is a simple utility library for applying animations to page elements as a user scrolls down. No animations are provided, just classes that you can attach any CSS animation to.

## Usage

Load the script on the page and call it with `dance()`.

Pass in options with an object:

```
const danceOptions = {
    threshold: 0.75,
    className: 'custom-has-animation',
};

dance(danceOptions);
```