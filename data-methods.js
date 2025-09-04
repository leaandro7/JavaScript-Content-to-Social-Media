// Methods of JavaScript

    // Numbers Methods
    let num = 123.456
    num.toFixed(2)  // "123.46" → rounds to 2 decimal places
    num.toString()  // "123.456" → converts to string
    num.toPrecision(4)  // "123.5" → formats to specified length
    Number.isInteger(num)  // false → checks if number is integer
    Number.parseFloat("123.45")  // 123.45 → converts string to float
    Number.parseInt("123px")  // 123 → converts string to integer

    // String Methods
    let text = "Hello World"
    text.length    // 11 → string length 
    text.toUpperCase() // "HELLO WORLD"
    text.toLowerCase() // "hello world"
    text.includes("Hello") // true → checks if substring exists
    text.startsWith("He") // true
    text.endsWith("ld")   // true
    text.indexOf("o")     // 4 → position of first occurrence
    text.slice(0, 5)      // "Hello" → extracts part of string
    text.replace("World", "JS") // "Hello JS"
    text.split(" ")       // ["Hello", "World"] → splits into array

    // Boolean Methods
    let bool = true;
    bool.toString(); // "true" → converts boolean to string

    // Array Methods
    let arr = [1, 2, 3];
    arr.push(6);        // [1,2,3] → adds element at end
    arr.pop();          // [1,2,3] → removes last element
    arr.shift();        // [2,3] → removes first element
    arr.unshift(0);     // [0,2,3] → adds element at start
    arr.concat([4,5]);  // [1,2,3,4,5] → merges arrays
    arr.join("-");      // "1-2-3" → converts array to string
    arr.slice(1,2);     // [2,3] → extracts subarray
    arr.splice(1,2);    // removes 2 elements from index 1
    arr.includes(3);    // true → checks if value exists
    arr.map(x => x*2);  // [2,4,6,8,10] → transforms each element
    arr.filter(x => x>2); // [3,4,5] → filters elements
    arr.reduce((a,b) => a+b, 0); // 15 → sums all elements

