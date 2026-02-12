
let num = prompt("Введите число");

let p = Number(num);

switch (true) {
  case num === null || num.trim() === "":
    alert("Вы ничего не ввели");
    break;

  case Number.isNaN(p):
    alert("Введите только числа");
    break;

  case p % 2 === 0:
    alert("Четное");
    break;
  default:
    alert("Нечетное");
}


let pr = prompt("Введите число");

let pm = Number(pr);

if (isNaN(pm) || pr === "") {
    alert("Введите только числа");
} 
else if ( pr === null || pr.trim() === "") {
    alert("Вы ничего не ввели");
}
else if (pm % 2 === 0) {
    alert("Четное");
} 
else {
    alert("Нечетное");
}



// while(i < 5) {
//     console.log(`${i + 1}Hello world`);    
//     i++;
// }

// do{
//     console.log(`${i + 1}Hello world`);    
//     i++;
// }while(i < 5)

// for( let i = 0; i < 5; i++){
//     console.log(`${i + 1}Hello world`);    
// }




// let num = 5;

// num > 5 && console.log("Hello world");



// let num = 10;

// switch (num){
//     case 5 : {
//      console.log("мало");    
//     break
//     }
//     case 10 : {
//      console.log("попал");    
//     break
//     }
//     case 15 : {
//     console.log("много");    
//     break
//     }
//  default: {
//     console.log("Таких значение нет");    
//  }
// }


// let num = 5;

// switch (true){
//     case num > 5: {
//      console.log("Hello world");    
//     break
//     }
//     case num === 10 : {
//      console.log("Hello geeks");    
//     break
//     }
//  default: {
//     console.log("Bey");    
//  }
// }






// let num =10

// if(num > 5){
//    console.log("Hello Geeks");
// }else{
//     console.log("Bye");
// }

// num > 5 
//      ? console.log("Hello Geeks")
//      :num === 5
//         ?console.log('Hello world')
//         : console.log("Bey");
        
     