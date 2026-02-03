/* Write a script that shows numbers from 1 to 100 | for cicle |  */

/* If the numbers are multiple of 3 and 5, write FizzBuzz| if/and condition | */

/* If the number is a multiple of number 3, write Fizz | if condition | */

/* If the number is a multiple of number 5, write Buzz | if condition |*/ 

/* If there is a not multiple number, just write the number instead| console.log(i) | */


for(let i=1; i<=100; i++) {

if( i % 3 == 0 && i % 5 == 0 ) {

    console.log(i, 'FizzBuzz!');
    
}

else if (i % 3 == 0) {
    
    console.log(i,'Fizz');
    
}
    else if (i % 5 == 0) {

        console.log(i,'Buzz');

    }

    else {

        console.log(i);
        
    }
}



