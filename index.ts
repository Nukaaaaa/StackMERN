// 1

// let sstatus: "active" | "inactive";

// sstatus = "inactive";
// sstatus = "active";

// console.log(sstatus);


// 2

// interface Car {
//     brand: string;
//     year: number;
//     owner?: string;
// }

// const car1: Car = {
//     brand: "Toyota",
//     year: 1992
// };

// const car2: Car = {
//     brand: "BMW",
//     year: 2004,
//     owner: "Nuka"
// };

// console.log(car1 ,'\n',car2)



// 3

// function identity<T>(value : T): T {
//     return value;
// }

// let num = identity<number>(42);
// console.log(num)

// let string = identity<string>("Nuka");
// console.log(string);

// let arr = identity<number[]>([1, 2, 3]);
// console.log(arr);


// 4
// enum OrderStatus {
//   Pending,
//   Shipped,
//   Delivered
// }

// function getOrderMessage(status: OrderStatus): string {
//   if (status === OrderStatus.Pending) {
//     return "⏳ Заказ ожидает обработки.";
//   } else if (status === OrderStatus.Shipped) {
//     return "🚚 Заказ отправлен!";
//   } else if (status === OrderStatus.Delivered) {
//     return "📦 Заказ доставлен.";
//   }
//   return "Неизвестный статус.";
// }

// console.log(getOrderMessage(OrderStatus.Pending));   
// console.log(getOrderMessage(OrderStatus.Shipped));   
// console.log(getOrderMessage(OrderStatus.Delivered)); 









// final tasks 1

// function sumArray(numbers: number[]): number {
//     return numbers.reduce((acc, n) => acc + n,0);
// }

// console.log(sumArray([1, 2, 3, 4]));


// final tasks 2

// type UserId = string | number;
 
// let user1: UserId = 1;
// let user2: UserId = "A1";

// console.log(user1,user2);


// final tasks 3
// class Student {
//     id: number;
//     name: string;

//     constructor(id: number, name: string){
//         this.id = id;
//         this.name = name;
//     }

//     study(): void {
//         console.log(this.id+ " is studying")
//     }
// }


// const student =  new Student(1, "Nuka");
// student.study();
