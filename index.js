// obekt

// let objekt = {}
// let newObj = new Object()

// console.log(objekt);
// console.log(newObj);

let user = {
    name: "Mirbek",
    age: 16,
}

user.age = 17
user.city = "kara kol"

// console.log(user);
// console.log(user.name);


let admin = {
    name: "Gulzar",
    age:19,
    address: {
        street: "Manas",
        number: 132,
    }

}
admin.address.street = "chui"
admin.address.students = false
admin["age"] = 16
delete admin.name
// console.log(admin);


let product = {
    title: "juzum",
    price: 150,
    salmagy: 4.5

}

// console.log(product.price * product.salmagy);
// console.log(120 * 4.5);

// if("title" in product){
//     alert("yes")
// }
if("age" in product){
    alert("yes")
}

let {title, price, salmagy} = product
// console.log(title, price, salmagy);

let about = {
    city: "Kara Kol",
    status: "single",
    
}

let user1 = {
    name: "Aktilek",
    age: 17,
    ...about,
}

// console.log(user1);

// let a = prompt("Atynyz kim?")
// let b = prompt("Kancha jashtasyz?")



// function createUser(a,b) {
//     return {
//         name: a,
//         age: b,
//     }
// }
// let result = createUser(a,b)
// console.log(result);



// box.innerHTML = `<h1>${result.name}</h1>`
// item.innerHTML = `<h1>${result.age}</h1>`



let box = document.getElementById("box");
let car = {
    brand: "Toyota",
    model: "Camry",
    year: 2021,
    color: "Black",
    mileage: 15000,  
    image: "https://d8a6a33f-3369-444b-9b5f-793c13ff0708.selcdn.net/media/common/car_slider_item/tradeins.space/uploads/photo/9612823/d1f64c83c49ec0113303f58c8d5040a6.png?v122"
};

box.innerHTML = 
    `<img class="image" src="${car.image}" alt="${car.brand} ${car.model}" />
    <p>Brand: ${car.brand}</p>
    <p>Model: ${car.model}</p>
    <p>Year: ${car.year}</p>
    <p>Color: ${car.color}</p>
    <p>Mileage: ${car.mileage} km</p>`;


    let item = document.getElementById("item");
    let Dyson = {
        brand: "Dyson",
        model: "DC37 Animal Complete",
        year: "2024",
        color: "розовый/ серебристый",
        image: "https://img.mvideo.ru/Pdb/20024594b.jpg"
};

item.innerHTML = 
    `<img src="${Dyson.image}" alt="${Dyson.brand} ${Dyson.model}" />
    <p>Brand: ${Dyson.brand}</p>
    <p>Model: ${Dyson.model}</p>
    <p>Year: ${Dyson.year}</p>
    <p>Color: ${Dyson.color}</p>`; 
    
   
let content = document.getElementById("content");
let phone = {
    brand: "Apple",
    model: "Apple iPhone 16 Pro Max",
    year: "2024",
    color: "black",
    image: "https://phones.mintmobile.com/wp-content/uploads/2024/09/Apple_iPhone_16_Pro_Max_black_titanium_front_back1.png"
}

content.innerHTML = 
    `<img src="${phone.image}" alt="${phone.brand} ${phone.model}" style="width:200px; height:auto;" />
    <p>Brand: ${phone.brand}</p>
    <p>Model: ${phone.model}</p>
    <p>Year: ${phone.year}</p>
    <p>Color: ${phone.color}</p>`;