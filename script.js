// String METHODS
//OZGARTIRUVchi_nomi.metod_nomi()
// let string = "Kachon Polat jinni jinni gaplarini toxtatadi?"
// console.log(string.length) //length -> soz uzunligi


// let message = 'otash toqqa ketti?'
// console.log(message.toUpperCase()) //harflano kotta qilish

// let mess = 'otash toqqa ketti?'
// console.log(mess.toLowerCase()) //harflano kichkina qilish



// let rep = 'youre so pretty'
// console.log(rep.replace( 'youre', 'I am'))

// let item = 'hello world'
// console.log( item.indexOf('l')) //harfni necjinchida tuganini chiqazadi


// let info = 'Аббосхожа слишком тормоз потому что уни кизлага суяги ио ахаххахахахх';
// console.log(info.slice(7))  //kesib berish

// let people = 'Kamron,Javoh,Sharvar';
// console.log(people.includes('Kamron')) //



// HOMEWORK:


let boy = prompt("ismingizni kiriting");
let lolo = prompt("bitta harfni yozing");

if (boy && lolo) {
   
    if (boy.includes(lolo)) { 
        alert(`${boy} ismining ichida ${lolo} harfi mavjud`);
    } else {
        alert(`${boy} ismining ichida ${lolo} harfi mavjud emas`);
    }

} else {
    alert("Ism yoki harf kiritilmadi!");
}


