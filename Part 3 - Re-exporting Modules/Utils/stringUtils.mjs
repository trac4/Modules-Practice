export function reverse(string) {
    return string.split('').reverse().join('')
}

export function removeFirstLetter(string) {
    return string.slice(1);
}

const twoLetterBlends = [
  "bl",
  "cl",
  "fl",
  "gl",
  "pl",
  "sl",
  "br",
  "cr",
  "dr",
  "fr",
  'gr',
  'pr',
  'tr',
  'sc',
  'sk',
  'sm',
  'sn',
  'sp',
  'st',
  'sw',
  'qu',
  'rh',
  'th',
  'sh',
  'gh',
  'ph',
  'ch',
  'wh',

];

const threeLetterBlends = [
    'str',
    'spl',
    'spr',
    'scr',
    'shr',
    'thr',
    'squ',
    'phr',
    'phl',
];

const vowels = ['a','e','i','o','u'];

export function pigLatin (string) {
    let separateWords = string.split(' ').map(word => {
        if (vowels.includes(word[0].toLowerCase())) return (word + `-yay`);
        if (threeLetterBlends.includes(word.slice(0,3).toLowerCase())) return (word.slice(3) + `-${word.slice(0,3)}ay`);
        if (twoLetterBlends.includes(word.slice(0,2).toLowerCase())) { 
            return (word.slice(2) + `-${word.slice(0,2)}ay`);
        } else {
            return (word.slice(1) + `-${word.slice(0,1)}ay`);
        }
        
    })
    return separateWords.join(' ');
}