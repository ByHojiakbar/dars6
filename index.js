// // class Car{
// // constructor(carname, categore, caryear, car_color){
        
// //             this.carname = carname;
// //             this.categore = categore;
// //             this.caryear = caryear;
// //             this.car_color = car_color;
// //         }
// //     }

// //     let bmw = new Car(`BMW, Germany, 2025, qora`);
// //  console.log(bmw);

// class Animal{
//     constructor(animalname, animal_age, animal_tpe) {
//         this.animalname;
//         this.animal_age;
//         this.animal_tpe;
//     }
// }

// class AnimalFemale extends Animal{
//     constructor(animalname, animal_age, animal_tpe){
//         super(animalname, animal_age, animal_tpe);
//         this.gender = `female`
//     }
// }

// class AnimalMale extends Animal{
//     constructor(animalname, animal_age, animal_tpe){
//         super(animalname, animal_age, animal_tpe);
//         this.gender = `male`
//     }
// }

// let AnimalMale = new AnimalMale(`Cat`, 1, `Uy hayvoni`);
// let AnimalMale = new AnimalMale(`Dog`, 2, `Uy hayvoni`);
// console.log(AnimalFemale , AnimalMale);




class Car {
    constructor(name , type , color , category , brend) {
        this.name = name;
        this.type = type;
        this.color = color;
        this.category = category;
        this.brend = brend;

    }
}

let BYD = new Car('BYD', 'electronic', 'white' , 'SPORT' , 'BYD')
let ZEEKR = new Car('ZEEKR', 'electronic', 'Black', 'Sport', 'ZEEKR')

console.log(BYD, ZEEKR)

class car {
    constructor(name , type , color , category , brend) {
        this.name = name;
        this.type = type;
        this.color = color;
        this.category = category;
        this.brend = brend;

    }
}

let MERS = new car('MERS', 'Mechanics', 'Black' , 'SPORT' , 'MERS')
let BMW = new car('BMW', 'Mechanics', 'Red' , 'SPORT' , 'BMW')
let TAHOE = new car('TAHOE', 'Mechanics', 'white' , 'SPORT' , 'TAHOE')
 console.log(MERS, BMW, TAHOE);
 