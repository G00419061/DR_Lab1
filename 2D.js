const ages = [25, 31, 42, 77]; //array of numbers

let myArray = ages.map(
    (element) =>{
        if(element < 70){ //picks number under 70 only
            console.log(element*2); //multiplies and prints selected numbers by 2
        }else{
            console.log(element); //prints non multiplied numbers
        }
    }
)

