// 1
// function add(a: number, b: number): number {
//     return a+b;
// }

// console.log(add(1,2));


// 2
// let sstatus: "active"| "inactive";

// sstatus = "active";
// sstatus = "inactive"

// console.log(sstatus);


// 3
// interface Car {
//     brand: string,
//     year: number;
//     owner?: string;
// }

// interface Mers extends Car{
//     property?: boolean;
// }



// const car2: Car = { brand: "BMW",year: 2005,owner:"Nuka"}


// console.log(car1);
// console.log(car2);


// 4
// function identity<T>(value: T): T{
//     return value;
// }

// let num = identity<number>(42);
// console.log(num);
// let string = identity<string>("Narxoz");
// console.log(string);
// let arr = identity<number[]>([1,2]);
// console.log(arr);


// 5
// enum OrderStatus{
//     Shipped,
//     Pending,
//     Delivered
// } 

// function getOrderMessage(status: OrderStatus): string {
//     if (status === OrderStatus.Pending) {
//         return "Заказ ожидается";
//     }else if(status === OrderStatus.Shipped){
//         return "Заказ отправлен";
//     }else if(status === OrderStatus.Delivered){
//         return "Заказ доставлнен";
//     }
//     return "awdwa";
// }
// console.log(getOrderMessage(OrderStatus.Shipped));
// console.log(getOrderMessage(OrderStatus.Pending));
// console.log(getOrderMessage(OrderStatus.Delivered));


// 6
// function sumArray(numbers: number[]): number{
//     return numbers.reduce((acc, n) => acc + n, 0);
// }
// console.log(sumArray([1,2,3]));


// 7

// type UserId = string| number;

// let user1: UserId = 1;
// let user2: UserId ="aaa";

// console.log(user1,user2);


// 8
// class Student {
    
//     constructor(  private id: number,  private name: string){
//         this.id = id;
//         this.name = name;
//     }

//     study():void{
//         console.log(this.id + " is studying");
//     }
    
//     print(): number{
//         return this.id;
//     }
// }

// const student = new Student(1,"Nuka");
// student.study();