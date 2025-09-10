// Practice: Converting Character Arrays

// Helper function to decode reversed messages
function decodeMessage(msg) {
  return msg.split('').reverse().join('');
}

// Task 1: Decode the given reversed messages
let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

console.log("Decoded Message 1:", decodeMessage(message1));
console.log("Decoded Message 2:", decodeMessage(message2));
console.log("Decoded Message 3:", decodeMessage(message3));
console.log("Decoded Message 4:", decodeMessage(message4));

// Task 2: Write your own reverse messages
let myMessage1 = "Keep believing in yourself!";
let myMessage2 = "Small steps lead to big results.";

console.log("Original My Message 1:", myMessage1);
console.log("Reversed My Message 1:", myMessage1.split('').reverse().join(''));

console.log("Original My Message 2:", myMessage2);
console.log("Reversed My Message 2:", myMessage2.split('').reverse().join(''));
