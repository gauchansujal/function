const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function celtofahrenheit(c){
    let f = (c * 9/5) + 32;
    return `${c}°C = ${f}°F`;
}

rl.question("Enter celsius: ", function(answer){
    const c = Number(answer);
    console.log(celtofahrenheit(c));
    rl.close();
});
// we can solve this with many ways 
// arrow function 
// return function
//regular function
//function expresssion 
//defualt parameters
//Reset parameters
