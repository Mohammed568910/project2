let employee1 = {
    name: "Ahmed",
    age: 20,
    major: "sales",
    isManager: false,
    address: {
        country: "Egypt",
        city: "Cairo"
    },
    skills: ["communication", "negotiation", "crm"],
    salary: [4000, 4200, 4500] 
};
let employee2 = {
    name: "Sara",
    age: 22,
    major: "marketing",
    isManager: false,       
    address: {
        country: "Egypt",
        city: "Alexandria"
    },
    skills: ["creativity", "branding", "seo"],
    salary: [3500, 3700, 3900]  
};  
 let employee3 = {
    name: "Omar",
    age: 21,
    major: "it",
    isManager: true,
    address: {
        country: "UAE",
        city: "Dubai"
    },
    skills: ["programming", "networking", "security"],
    salary: [8000, 8200, 8500],
};
let allEmployees = [employee1, employee2, employee3];
// حساب متوسط راتب كل موظف
var totalemployee1=employee1.salary[0]+employee1.salary[1]+employee1.salary[2] 
var avg1=totalemployee1 / employee1.salary.length;
console.log(avg1);

var totalemployee2=employee2.salary[0]+employee2.salary[1]+employee2.salary[2] 
var avg2=totalemployee2 / employee2.salary.length;
console.log(avg2);

var totalemployee3=employee3.salary[0]+employee3.salary[1]+employee3.salary[2] 
var avg3=totalemployee3 / employee3.salary.length;
console.log(avg3);

console.log("=================================");
    console.log("name:", employee1.name);
    console.log("job title :", employee1.major);
    console.log("Is manager or not?", employee1.isManager);
    console.log(avg1);
    console.log("number os skills:", employee1.skills.length);

    console.log("=================================");
    console.log("name:", employee2.name);
    console.log("job title :", employee2.major);
    console.log("Is manager or not?", employee2.isManager);
    console.log(avg2);
    console.log("number os skills:", employee2.skills.length);

    console.log("=================================");
    console.log("name:", employee3.name);
    console.log("job title :", employee3.major);
    console.log("Is manager or not?", employee3.isManager);
    console.log(avg3);
    console.log("number os skills:", employee3.skills.length);
    console.log("=================================");
    console.log("salary employee1 two month :",employee1.salary[0] + employee1.salary[1]);

    var totalemployeessalary= totalemployee1 + totalemployee2 + totalemployee3;
    console.log("total employees salary: ", totalemployeessalary);
    console.log("=================================");
console.log("name:", typeof employee1.name);
console.log("age:", typeof employee1.age);
console.log("jobTitle:", typeof employee1.jobTitle);
console.log("isManager:", typeof employee1.isManager);
console.log("address:", typeof employee1.address);
console.log("skills:", typeof employee1.skills);
console.log("salary:", typeof employee1.salary);