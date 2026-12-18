// Question 1
 student = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
console.log(student);
// Question 2
 car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};
console.log(car.brand);
console.log(car.model);
// Question 3
 book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};
console.log(book["title"]);
console.log(book["author"]);
// Question 4
 student2 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
student2.age = 21;
student2.grade = "A";
console.log(student2);
// Question 5
 customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};
customer["city"] = "Hargeisa";
console.log(customer);
// Question 6
 student3 = {
    name: "Amina",
    major: "Data Science"
};
student3.nationality = "Somali";
student3["phoneNumber"] = "0615555555";
console.log(student3);
// Question 7
 student4 = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
student4.greet();
// Question 8
 bankAccount = {
    holderName: "Mohamed",
    balance: 2500,
    showBalance: function() {
        console.log(this.holderName);
        console.log(this.balance);
    }
};
bankAccount.showBalance();
// Question 9
 product = {
    name: "Laptop",
    price: 750,
    quantity: 10,
    calculateTotal: function() {
        return this.price * this.quantity;
    }
};
console.log(product.calculateTotal());
// Question 10
 employee = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};
for ( key in employee) {
    console.log(key + ": " + employee[key]);
}
// Question 11
 student5 = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};
console.log(Object.keys(student5));
// Question 12
 student6 = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};
console.log(Object.values(student6));
// Question 13
 product2 = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};
console.log(Object.entries(product2));
// Question 14
 student7 = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};
console.log(student7.name);
console.log(student7.courses);
// Question 15
 employee2 = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee2.name);
console.log(employee2.skills);
// Question 16
 restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[3]);


// Question 17
 student8 = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student8.courses.push("NLP");
student8.courses[3] = "SQL";
console.log(student8);
// Question 18
 student9 = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log(student9.name);
console.log(student9.address.city);
// Question 19
 customer2 = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log(customer2.name);
console.log(customer2.account.balance);
// Question 20
 employee3 = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};
employee3.contact.phone = "0616795478";
console.log(employee3.contact);
// Question 21
 student10 = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};
console.log(student10.name);
console.log(student10.courses[1]);
console.log(student10.address.city);
// Question 22
 product3 = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};
console.log(product3.name);
console.log(product3.features);
console.log(product3.supplier.name);
// Question 23
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}
 studentN = new Student("Ali", 20, "Computer Science");
 studentM = new Student("Amina", 22, "Data Science");
console.log(studentN);
console.log(studentM);
// Question 24
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    showInfo() {
        console.log(this.brand);
        console.log(this.year);
    }
}
 car1 = new Car("Toyota", 2022);
 car2 = new Car("BMW", 2024);
car1.showInfo();
car2.showInfo();
// Question 25
 jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
 studentX = JSON.parse(jsonData);
console.log(studentX.name);
console.log(studentX.courses);
studentX.university = "Jamhuriya University";
 updatedData = JSON.stringify(studentX);
console.log(updatedData);