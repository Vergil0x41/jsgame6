let people = [1,2,3,4,5,6,7,8,9,10,11]

let white = []

let niggas = []

function police(){
    for(let i of people){
        if(i % 2 == 0){
            white.push(i)
        }else {
            niggas.push(i)
        }
    }
}

police()

console.log("Четные числа: " + white );
console.log("Нечетные числа: " + niggas);
console.error("Vergil0x41");


