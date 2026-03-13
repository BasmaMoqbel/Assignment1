// Assignment1
// Part 1: Coding Questions

// 1.Convert the string "123" to a number and add 7.
let x = "123";
let y = 7;
let num = Number(x);
console.log("Q1:",num + y);


// 2.Check if the given variable is falsy and return "Invalid" if it is. 
// •Input Example: 0
// •Output Example: "Invalid"
let value =0;

if (!value) {
    console.log("Q2:","Invalid");
} else {
    console.log("Q2:",value);
}

//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
// •Output Example:1, 3, 5, 7, 9
for (let i = 1; i <= 10; i++) {

    if (i % 2 == 0) {
        continue;
    }

    console.log("Q3:",i);
}
// 4.Create an array of numbers and return only the even numbers using filter method.
// •Input Example: [1, 2, 3, 4, 5]
// •Output Example: [2,4]
let numbers = [1,2,3,4,5];
let evenNumbers = numbers.filter(function(num){
    return num % 2 == 0;
});

console.log("Q4:" ,evenNumbers);

// 5.Use the spread operator to merge two arrays, then return the merged array. 
// •Input Example: [1, 2, 3], [4, 5, 6]
// •Output Example: [1, 2, 3, 4, 5, 6]

let arr1 = [1,2,3];
let arr2 = [4,5,6];

let mergedArray = [...arr1, ...arr2];

console.log("Q5:" ,mergedArray);

// 6.Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). 
// •Input Example: 2
// •Output Example: “Monday”
function getDay(num){
    switch(num){
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid";
    }
}

console.log("Q6:" ,getDay(2));

// 7.Create an array of strings and return their lengths using map method
// •Input: ["a", "ab", "abc"]
// •Output Example: [1, 2, 3]
let words = ["a","ab","abc"];

let lengths = words.map(function(word){
    return word.length;
});
console.log("Q7:",lengths);

// 8.Write a function that checks if a number is divisible by 3 and 5. 
// •Input Example: 15
// •Output Example: “Divisible by both”
function checkNumber(num){
    if(num % 3 === 0 && num % 5 === 0){
        return "Q8: Divisible by both";
    } else {
        return "Q8:Not divisible by 5 or 3";
    }

}

console.log(checkNumber(15));

// 9.Write a function using arrow syntax to return the square of a number
// •Input Example: 5
// •Output Example: 25
const square = (num) => {
    return num * num;
};

console.log("Q9:" ,square(5));


// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// •Input Example: const person = {name: 'John', age: 25}
// •Output Example: 'John is 25 years old'
const person = { name: "John", age: 25 };

function getInfo({ name, age }) {
    return `${name} is ${age} years old`;
}

console.log("Q10:" ,getInfo(person));

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. 
// •Input Example: 1, 2, 3, 4, 5
// •Output Example: 15
function sum(...numbers){
    let total = 0;
    numbers.forEach(function(num){
        total += num;
    });

    return total;
}
console.log("Q11:" ,sum(1, 2, 3, 4, 5));

// 12.Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. 
// •Output Example: “Success”
function getMessage(){

    return new Promise(function(resolve){

        setTimeout(function(){
            resolve("Success");
        },3000);

    });

}

getMessage().then(function(result){
    console.log("Q12:" ,result);
});

// 13.Write a function to find the largest number in an array. (0.5 Grade)
// •Input Example: [1, 3, 7, 2, 4]
// •Output Example: 7
let arr = [1, 3, 7, 2, 4];

function largestNumber(arr) {
    let largest = arr[0];

    arr.forEach(function(num) {
        if (num > largest) {
            largest = num;
        }
    });

    return largest;
}

console.log("Q13", largestNumber(arr));

// 14.Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// •Input Example: name: "John", age: 30}
// •Output Example: ["name", "age"]
function getKeys(obj){
    return Object.keys(obj);
}

console.log("Q14:", getKeys({ name: "John", age: 30 }));

// 15.Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// •Input: "The quick brown fox"
// •Output: ["The", "quick", "brown", "fox"]
function splitWords(str){
    return str.split(" ");
}

console.log("Q15:", splitWords("The quick brown fox"));


// B. Part 2: Essay Questions

// 1.What is the difference between forEach and for...of? When would you use each?
// *forEach =>تستخدم مع الاري انو تلف على كل عنصر من عنصرها و ما بنفع استخدم معها break , continue
// *for...of => بتلف على العناصر اللي بنفع تتكرر و بنتسخدم معها break , continue



// 2.What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
// *hoisting => انو البرنامج بياخد المتغيرات الموجودة في البرنامج نفسو و بيرفعو فوق قبل تنفيذ اي اشي داخل الكود
    // example :console.log(x);
    // var x = 10; 
    // اول اشي راح ياخد المتغيرات الموجودة بالبرنامج و يرفعها فوق و بعدها ينفذ فلما يجي ينفذ امر الطباعة عشان استخدمنا var راح يعطيني انها undifined اما لو استخدمنا  , const,let  راح يعطينا انو ايرور connot access.... و لانو ال var  function scope بتنشاف من كل مكان ما عدا لما تكون داخل ال function 
// *Temporal Dead Zone (TDZ) => الفترة اللي ما بنفع استخدم استخدم المتغيرات اللي بنعرفها ب let , const   قبل ما تكون مهيئة للاستخدام  
    // example :console.log(x);
    // let x = 5;
    //  راح يصير ايرور انو مش قادر يوصللها connot access....
    

// 3.What are the main differences between == and ===?
// *== => بتفارن قيمة بقيمة بعض النظر عن التايب او النوع المتخدم اي بتحول القيمة بعدها بتساوي 
// *=== => بتقارن قيمة بقيمة مع مراعاة البتايب المستخدم اي لازم يكون نفس النوع 


// 4.Explain how try-catch works and why it is important in async operations.
// تستخدم لنتعامل مع الاخطاء المتوقع حدوثها بالبرنامج فبدل من ان يتوقف البرنامج و يصير ايرور بنكون مرتبين الاشياء اللي متوقعينها و حطينها داخلو فالكود المتوقع انو يصير ايرور فيه بنحطو في try  و catch  شو بدنا اياه يعمل لو صار الايرور 
//  و مهمة في async operations لانو في عملياتها زي بدي اجيب بيانات من الانترنت او بدي اقرء ملفات او دالة ترجع Promise فالخطأ بيصير بعد التنفيذ الموجود  فلما ما استخدمها معها بصير توقف توقف للبرنامج كاملا او بصير اخطاء مش متوقعة  فالاحسن استخدمهم معها 


// 5.What’s the difference between type conversion and coercion? Provide examples of each.
//*Type Conversion => هان يتم التحويل بشكل يدوي باستخدام بعض الميثود الموجودة بالبرنامج كثل String() و Number() و Boolean()
    // example :Number("123")
// *Type Coercion => هان البرنامج نفسو بقوم بالتحويل تلقائي  وقت تنفيذ العملية 
    //example : let x ="5" + 2 => "52"
