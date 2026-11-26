let students = [

    { name: "John", age: 18, score: 85 },

    { name: "Mary", age: 17, score: 45 },

    { name: "David", age: 19, score: 75 },

    { name: "Grace", age: 18, score: 90 },

    { name: "Peter", age: 20, score: 35 }
  
];

let result =students.reduce((x, y)=>{
    return x + y.score
},0)
let averagescore=result/students.length;
console.log(averagescore)