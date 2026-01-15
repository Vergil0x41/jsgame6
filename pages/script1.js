let array = []

function check(item){
    if(array.includes(item)){
        alert("Такой элемент уже существует! Введите что-то другое!")
        console.warn(`Элемент ${item} уже существует! Введите что-то другое!`)
    } else{
        array.push(item)
        console.log("Добавлен новый элемент массива: " + item)
    }
}

function del(item) {
    if(array.includes(item)){
        array.splice(array.indexOf(item), 1)
        console.log("Удалён элемент массива: " + item)
    }else {
        alert("Такого элемента нету в массиве!")
        console.warn("Невозможно удалить элемент которго нет в массиве!")
    }
}

while(true) { //Можно было с for Infinity
    let command = prompt("Введите команду: Например (add, Иван | del, Иван)")
    if(command.split(',')[0] == "add"){
        check(command.split(',')[1])
    }else if(command.split(',')[0] == "del"){
        del(command.split(',')[1])        
    }else if(command == "stop"){
        console.warn("Вы остановили процесс. Перезагрузите сайт что бы запустить процесс заново..");
        break
    }else {
        alert("Неверная команда!")  
    }
}

console.log(array);
console.error("Vergil0x41")

