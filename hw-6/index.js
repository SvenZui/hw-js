const students = [
  { id: 1, name: "Олег", age: 19, course: 2, averageGrade: 88, city: "Львів" },
  { id: 2, name: "Марія", age: 20, course: 3, averageGrade: 95, city: "Київ" },
  { id: 3, name: "Іван", age: 18, course: 1, averageGrade: 76, city: "Харків" },
  { id: 4, name: "Софія", age: 21, course: 4, averageGrade: 91, city: "Одеса" },
  { id: 5, name: "Андрій", age: 19, course: 2, averageGrade: 84, city: "Дніпро" },
  { id: 6, name: "Катерина", age: 22, course: 4, averageGrade: 98, city: "Львів" }
];

// 1 завдання
// const maxx = students.reduce((acc, val) => acc + val.averageGrade, 0)
// const avg = maxx / students.length;
// console.log(avg)

// // 2 завдання
// const totalAge = students.reduce((acc, val) => acc + val.age, 0);
// console.log(totalAge);

// 3 завдання
// const city = students.reduce((acc, val) => {
//   acc[val.city] = (acc[val.city] || 0) + 1
//   return acc;
// }, {})
// console.log(city);

// 4 завдання 
// const sorted_min_max = [...students].sort((a,b) => a.averageGrade-b.averageGrade)
// const sorted_max_min = [...students].sort((a,b) => b.averageGrade - a.averageGrade)
// console.log(sorted_max_min, sorted_min_max)

// 5 завдання
const sortedByAge = [...students].sort((a,b) => a.age - b.age)
const min = sortedByAge[0].age;
const max = sortedByAge[sortedByAge.length - 1].age;

console.log('Максимальний вік:',max,"Мінімальний вік:",min)