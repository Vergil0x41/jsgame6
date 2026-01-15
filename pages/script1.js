let array = []

while(true) { //Можно было с for Infinity
    let command = prompt("Введите команду: Например (add, Иван | del, Иван)")
    if(command.split(',')[0] == "add"){
        array.includes(command.split(',')[1]) ? alert("Такой элемент уже существует! Введите что-то другое!") : array.push(command.split(',')[1])
        array.includes(command.split(',')[1]) ? console.warn(`Элемент ${command.split(',')[1]} уже существует! Введите что-то другое!`) : console.log("Добавлен новый элемент массива: " + command.split(',')[1])
    }else if(command.split(',')[0] == "del"){
            array.includes(command.split(',')[1]) ? array.splice(array.indexOf(command.split(',')[1]), 1) : alert("Такого элемента нету в массиве!")
            array.includes(command.split(',')[1]) ? console.log("Удалён элемент массива: " + command.split(',')[1]) : console.warn("Невозможно удалить элемент которго нет в массиве!");  
    }else if(command == "stop"){
        console.warn("Вы остановили процесс. Перезагрузите сайт что бы запустить процесс заново..");
        break
    }else {
        alert("Неверная команда!")  
    }
}

console.log(array);
console.error("Vergil0x41")

