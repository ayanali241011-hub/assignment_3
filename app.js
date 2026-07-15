



//TASK 1: Greeting User


// let name = prompt("AYAN");
// let age = prompt("15");

// alert("WELCOME," + " " + name + "!" + " " + "you are" + " " + age + " " + "years old.");

// console.log("name:" , name);
// console.log("age", age);




//TASK 2:Student Grade

// function studentsGrade(marks) {
//     if(marks >= 80) {
//         console.log("A");    
//     }
//         else if(marks >= 70) {
//         console.log("B");
//     }
   
//       else if(marks >= 60) {
//       console.log("C");
//         }

//     else if(marks >= 50){
//         console.log("PASS");
//     }


//    else if(marks < 50) {
//      console.log("FAIL");
//    }
// }
// //function call
// studentsGrade(88);
// studentsGrade(76);
// studentsGrade(64);
// studentsGrade(57);
// studentsGrade(43); 





// Task 3: Even Numbers


// console.log("Even numbers from 1 to 50:");

// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }



// // Task 4: Reverse Counting



// console.log("Reverse counting:");

// let count = 10;

// while (count >= 1) {
//     console.log(count);
//     count--;
// }


// // Task 5: Array Operations

// let names = ["Ayan", "Ahmed", "Sara", "Zain"];

// names.push("Ayan");
// names.shift();
// names.unshift("sir talal");
// names.pop();
// console.log("Final Array:", names);


// // Task 6: Slice and Splice


// let numbers = [10, 20, 30, 40, 50, 60];

// // Slice
// let slicedArray = numbers.slice(1, 4);

// // Splice
// numbers.splice(2, 2);

// console.log("Sliced Array:", slicedArray);
// console.log("Original Array after Splice:", numbers);


// // Task 7: Objects

// let student = {
//     name: "Ali",
//     age: 18,
//     city: "Karachi",
//     course: "JavaScript"
// };

// console.log("Student Name:", student.name);
// console.log("Student City:", student.city);

// // Task 8: Array of Objects


// let students = [
//     { name: "Ali", marks: 80 },
//     { name: "Sara", marks: 92 },
//     { name: "Ahmed", marks: 65 },
//     { name: "Zain", marks: 50 }
// ];

// // Part A - map()

// let studentNames = students.map(function(student) {
//     return student.name;
// });

// console.log("Student Names:", studentNames);

// students.forEach(function(student) {
//     console.log(student.name + " scored " + student.marks + " marks.");
// });

// function findTopper(students) {
//     let topper = students[0];

//     students.forEach(function(student) {
//         if (student.marks > topper.marks) {
//             topper = student;
//         }
//     });

//     console.log("Topper:", topper.name);
//     console.log("Marks:", topper.marks);
// }

// findTopper(students);