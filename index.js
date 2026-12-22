'use strict';

const mockData = require('./mockData.js').data;
const prompt = require('prompt-sync')();

const profile = {};

let firstName = prompt('What is your first name? ');
while (firstName === '' || !isNaN(firstName)) {
  console.log('Please enter a valid first name.');
  firstName = prompt('What is your first name? ');
}
profile.first_name = firstName;

let lastName = prompt('What is your last name? ');
while (lastName === '' || !isNaN(lastName)) {
  console.log('Please enter a valid last name.');
  lastName = prompt('What is your last name? ');
}
profile.last_name = lastName;

let age = Number(prompt('What is your age? '));
while (isNaN(age) || age < 18) {
    console.log('Please enter a valid age of 18 or higher.');
    age = Number(prompt('What is your age? '));
}
profile.age = age;

let gender = prompt('What is your gender? (M, F or X) ');
while (gender !== 'M' && gender !== 'F' && gender !== 'X') {
    console.log('Please enter M, F or X');
    gender = prompt('What is your gender? (M, F or X) ');
}
profile.gender = gender;

let genderPreference = prompt('What gender are you most interested in? (M, F or X) ');
while (genderPreference !== 'M' && genderPreference !== 'F' && genderPreference !== 'X') {
    console.log('Please enter M, F or X');
    genderPreference = prompt('What gender are you most interested in? (M, F or X) ');
}
profile.gender_preference = genderPreference;

let location = prompt('Where do you live? (rural or city) ');
while (location !== 'rural' && location !== 'city') {
    console.log('Please enter rural or city');
    location = prompt('Where do you live? (rural or city) ');
}
profile.location = location;

let minAge = Number(prompt('What is the minimum age you are interested in? '));
while (isNaN(minAge) || minAge < 18) {
    console.log('Please enter a valid age of 18 or higher.');
    minAge = Number(prompt('What is the minimum age you are interested in? '));
}
profile.min_age_interest = minAge;

let maxAge = Number(prompt('What is the maximum age you are interested in? '));
while (isNaN(maxAge) || maxAge < 18 || maxAge <= profile.min_age_interest) {
    console.log('Please enter a valid age of 18 or higher and higher than your minimum age.');
    maxAge = Number(prompt('What is the maximum age you are interested in? '));
}
profile.max_age_interest = maxAge;

const matches = [];
let matchCount = 0;

for (const candidate of mockData) {
    if (
        candidate.age > profile.min_age_interest &&
        candidate.age <= profile.max_age_interest &&
        candidate.gender === profile.gender_preference &&
        candidate.gender_preference === profile.gender &&
        candidate.location === profile.location &&
        profile.age > candidate.min_age_interest &&
        profile.age <= candidate.max_age_interest
  ){
    matches.push(candidate);
    matchCount++;
  }    
}
if (matchCount === 0) {
  console.log('Sorry, no matches found.');
} else if (matchCount === 1) {
  console.log('You have 1 match:');
} else {
  console.log('You have ' + matchCount + ' matches:');
}

for (const match of matches) {
console.log(`${match.first_name} ${match.last_name}, ${match.age}, ${match.location}`);
}

/*
AI gebruik:
Ik heb gebruikgemaakt van Claude. Aan het begin van het JavaScript project was mij nog niet alles duidelijk.
Wanneer ik iets niet begreep, heb ik uitleg gevraagd aan Claude. Ik kreeg vooral uitleg, tips
en soms een voorbeeld van een stuk code. Ik heb daarbij steeds gevraagd waarom iets op een bepaalde
manier werkt, zodat ik het zelf begreep en niet alleen overnam. Met die uitleg heb ik zelf verder
geschreven, mijn code laten nakijken door Claude en de tips gebruikt om fouten te verbeteren.
Door deze opdracht te maken met de uitleg van Claude, begrijp ik de stof nu veel beter dan voordat ik aan dit project begon.

Code waarbij AI heeft geholpen:
- Voorbeeld van while-loops voor voornaam (regel 8-13) en leeftijd (regel 22-27). Met dat patroon heb ik de andere vragen zelf geschreven.
- De checks voor naam (regel 9 en 16).
- De opzet van de matching-loop (regel 64-80) en de eerste twee leeftijdsvoorwaarden (regel 69-70).
- Een begin gemaakt van de matches (regel 81-91). En dit zelf verder aangepast in hoe ik het wilde.
*/

