// Task 1: Decode the Following Reversed Messages
// Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
// arrays dynamically. Then log the messages.
// 1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
// gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
// gnidoC"
// 2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB"
// 3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY"
// 4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ"

// Task 2: Write your own reverse messages
// 1. First, write your own short messages of inspiration (without reversing them).
// 2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between
// strings and arrays dynamically so that you have a reverse output.
// 3. Then log the messages

let message1reversed = `!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC`;
let message2reversed = `!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB`;
let message3reversed = `!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY`;
let message4reversed = `.rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ`;

console.log("\n");
console.log(`Message 1 is:  ${message1reversed.split('').reverse().join('')}`);
console.log(`Message 2 is:  ${message2reversed.split('').reverse().join('')}`);
console.log(`Message 3 is:  ${message3reversed.split('').reverse().join('')}`);
console.log(`Message 4 is:  ${message4reversed.split('').reverse().join('')}`);

let myMessage1 = 'Even when you\'re not alive, you\'ll keep on living';
let mayaAngelouQuote = 'I\'ve learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.  — Maya Angelou';

console.log(" ");
console.log(`Reverse message #1:  ${myMessage1.split('').reverse().join('')}`);
console.log(`Reverse message #2:  ${mayaAngelouQuote.split('').reverse().join('')}\n`);
