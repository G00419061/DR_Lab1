let Tasks = [] // array of tasks

let addTask = (task) => {
    Tasks.push(task); //adds task to array 
    console.log(task + " has been added to my Tasks!")  //prints message indicating insertion
}

let listAllTasks = () => {
    Tasks.forEach( //loops through all tasks
        (task) => {
            console.log(task) //prints list
        }
    )
}




let deleteTask = (task) => {
    let index = Tasks.indexOf(task) //returns index of first occurrence of a value in an array
    if (index > -1) {
        Tasks.splice(index, 1); //removes element at this index only
        console.log(task + " task has been removed") //prints to indicate element has been deleted
    } else {
        console.log(task + " was not in my Tasks") // prints if entered element does not exist in array
    }
    console.log("Number of tasks is " + Tasks.length); //prints number of tasks in the array



}

//tasks to be added
addTask("Work");
addTask("Eat");
addTask("College");

listAllTasks(); //prints all tasks

deleteTask("College")//task to be deleted

listAllTasks(); //prints all tasks



