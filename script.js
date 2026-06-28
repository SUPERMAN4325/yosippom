// Add your random thoughts or questions to this array!
const thoughts = [
    "If normal medicine expires, does it become poisonous or just less effective?",
    "Your stomach thinks all potatoes are mashed.",
    "If a tomato is a fruit, then ketchup is technically a smoothie.",
    "Nothing is ever truly lost until your mom can't find it.",
    "Websites are just beautifully styled documents that we trick rocks into thinking about.",
    "If you're waiting for the waiter, aren't you technically the waiter?",
    "Why do we say 'heads up' when we actually want people to duck?"
];

const displayElement = document.getElementById('thought-display');
const buttonElement = document.getElementById('next-btn');

function getRandomThought() {
    // Pick a random index from the thoughts array
    const randomIndex = Math.floor(Math.random() * thoughts.length);
    
    // Add a slight fade effect by changing text
    displayElement.textContent = thoughts[randomIndex];
}

// Listen for clicks on the button
buttonElement.addEventListener('click', getRandomThought);