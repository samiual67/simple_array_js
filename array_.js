let message = "Hello,\nWelcome to JavaScript!";
console.log(message);
// ARRAY : Enable Stroring  a Collection of MULTIPLE Items under a single Veriable Name 
// const num1 = 12;
// const num2 = 92;
// const num3 = 712;
// const num4 = 172;
// const num5 = 123;
// 12--> Index num=0 
// 92--> Index num=1
// ............
// 123--> Index num=4
// if Array index n then START index n=0 and last index =n-1 

var array =[12,92,712,172,123];
var array2=['Rahim', 'Karim', 'Jamal'];
array2[1]='SHISHIR';
var vh='Rahim';
var mixes_array3 = ['Rahim', 'Karim', 'Jamal',12,92,712,172,123];

let out1=mixes_array3.pop();
// POP()      Remove last Element from  array
// PUSH()   Added last element in Array
console.log('Array Numbers are:', array);
console.log('Array Length :', array.length);
console.log( 'First Array Number Are  :',array[0]);
console.log('Array Numbers are:', array2);
console.log('Array Length :', array2.length);
console.log( 'First Array Number Are  :',array2[0]);

// console.log('Array Numbers are:', array, '\nArray Length :',array.length, '\nNames are:', array2, '\nArray Length :',array2.length );
console.log(mixes_array3);
mixes_array3.push('SHISHIR');
console.log('Mixed ARRAY ARE :',mixes_array3);
console.log(mixes_array3.length);
console.log(out1);
mixes_array3.shift();
// 1st element remove
console.log(mixes_array3)
mixes_array3.unshift('Rafiq');
// 1st element add
console.log(mixes_array3);
console.log(array2.includes('Rahim'));
// Rahim ache ki nei check if has then True else false 

console.log(array2.indexOf('Jamal'));
// for Searching Index if result -1 then it mean there ib no element in array

// cheacking isit array or not 
console.log(Array.isArray(array2));
// its true output because array2 is an array
console.log(Array.isArray(vh));
// its False output because array2 is not an array


// join array
var join_array = array.concat(mixes_array3);
console.log(join_array);

// sLICE ARRAY

var slice=array.slice(1,3);
console.log(slice);
// output 92 and 712 because 2 num = 92 and 3 num= 712