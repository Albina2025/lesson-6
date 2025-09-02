//obektin 2 jolu

let object = {};
let newObject = new Object()

console.log(object);
console.log(newObject);


let user = {
    name: "Eldar"
}
user.name = "Bekjan"
user.age = 25
user.city = "Batken"
user.age = 18

// console.log(user);
// console.log(user.name);


let about = {
    name: "Mirbek",
    age: 17,
    address: {
        street: "Aitmatov",
        number: 87,
        status: false,
    }
}
about.address.street = "chui"
about.address.number = 131

delete about.age;
delete about.address.number;

about["name"] = "Shaxzod" //koshuu
about.address["status"] = "true"

// console.log(about);

// if("name" in about) {
//     alert("yes")
// }

// if("number" in about) {
//     alert ("yes")
// }else{
//     alert("no")
// }


let product = {
    title: "Alma",
    price: 60,
    weight: 13,
};

console.log(product.price * product.weight);

let {title, price, weight} = product

console.log(title);

let user1 = {
    name: "Bekjan",
    age: 18
}

let item = {
    status: "SImgle",
    city: "Osh",
    ...user1
}

if(item.age > 18){
    item.name = "Shaxzod"
}else{
    item.name = "Mirbek"
}
console.log(item);

let service = {
    title: "Iphone 16",
    price: 1800,
    id:1,
    Image:"https://asiastore.kg/image/cache/catalog/1newpage/apple/iphone/iphone16/16promax/deserttitanium/691-450x450.jpg"
}

let card = document.querySelector(".card")

card.innerHTML = `<div>
    <img src="${service.Image}" />
    <p>${service.price}</p>
    <h2>${service.title}</h2>
</div>`


let exam = 70;

let person = {name: "Asan", point: 65}
let person2 = {name: "Askat", point: 80}
let person3 = {name: "Kuba", point: 55}
let person4 = {name: "Uson", point: 75}


    if(person.point > exam){
        person.grade = "pass"
    } else {
        person.grade = "fail"
    } 
    console.log(exam);
    



    let service2 = {
        title: "La Voiture Noire",
        price: 16000000,
        id:1,
        Image:"https://tarantas.news/uploads/images/2023/02/03/SDAVMR_004.jpg"
    }
    
    let car = document.querySelector(".car")
    
    car.innerHTML = `<div>
        <img src="${service2.Image}" />
        <p>${service2.price}</p>
        <h2>${service2.title}</h2>
    </div>`

    let service3 = {
        title: "Contemporary home",
        price: 120000,
        id:1,
        Image:"https://www.home-interiors.in/wp-content/uploads/2020/08/hom-3.jpg"
    }
    
    let home = document.querySelector(".home")
    
    home.innerHTML = `<div>
        <img src="${service3.Image}" />
        <p>${service3.price}</p>
        <h2>${service3.title}</h2>
    </div>`

    // let service4 = {
    //     title: "La Voiture Noire",
    //     price: 16000000,
    //     id:1,
    //     Image:""
    // }
    
    // let car = document.querySelector(".car")
    
    // car.innerHTML = `<div>
    //     <img src="${service2.Image}" />
    //     <p>${service2.price}</p>
    //     <h2>${service2.title}</h2>
    // </div>`
    