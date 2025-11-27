
const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
	{
		name: "Thomas",
		male: true,
		age: 23,
		hobbies: ["cycling", "football", "pool"]
	},
	{
		name: "Susan",
		male: false,
		age: 26,
		hobbies: ["jogging", "travelling", "dancing"]
	},
	{
		name: "Monica",
		male: false,
		age: 21,
		hobbies: ["skateboarding", "guitar", "concerts"]
	},
	{
		name: "Avery",
		male: true,
		age: 28,
		hobbies: ["writing", "games", "memes"]
	},
	{
		name: "Phillip",
		male: true,
		age: 24,
		hobbies: ["boxing", "wrestling", "mma"]
	},
	{
		name: "Otto",
		male: true,
		age: 36,
		hobbies: ["movies", "cinema", "music"]
	},
	{
		name: "Annabelle",
		male: false,
		age: 30,
		hobbies: ["makeup", "fashion", "shopping"]
	},
	{
		name: "Cathy",
		male: false,
		age: 18,
		hobbies: ["design", "drawing", "css"]
	}
];

let combinedAge = 0;


for (let i = 0; i < people.length; i++)
{
    if (people[i].name === "Otto") {
        continue;
    } else {
        const randomIndex = cities [Math.floor(Math.random() * cities.length)]
        people[i].city = randomIndex;
        people[i].title = people[i].male? "Mr." : "Ms.";
        people[i].age += +2;
        people[i].hobbies += ",coding";
        combinedAge += people[i].age;
        
    };
}


// console.log(people,combinedAge);

let averageAge = combinedAge / people.length;

// console.log(averageAge);



//Oppg2.

function rollDice(times,)
{
    //made to store the array once it has been filled
    let result = [];

    for (let i = 0; i < times; i++)
    {
        //makes number between 0 and less then/ <6 & .floor turns it to 0-5 and +1 makes it 1-6.
        let randomNum = Math.floor(Math.random() * 6) + 1;
        // the array was empty so this modifies it to the conditions.
        result.push(randomNum);
    }
    
    return result;
    
}

// let diceRolls = rollDice(5);

// console.log(diceRolls);

//kunne sikkert integrert sidene i funksjonen over men ble forvirret og skrev en ny en istedet.

function rollDice(times, sides)
{
    const results = [];
    for (let i = 0; i < times; i++)
    {
        const roll = Math.floor(Math.random() * 20) + 1;
        results.push(roll);
    }
    return results;
}

// let diceRolls = (rollDice(6,20));

// console.log(diceRolls);



//oppg3

 const stupidWords = ["jAvAscRiPt", " iS ", "  hARd", "foR    ", "mE"]

 function cleanString(strings)
 {
    const result = [];
    for (const str of strings)
        {
            const cleaned = str.trim().toLowerCase();
            result.push(cleaned);
        }
        return result;
}
//This logs out a cleaned up array
//  console.log(cleanString(stupidWords));

//this turns the cleaned array into a string.

const cleanedUp = cleanString(stupidWords);

const finalString = cleanedUp.join(" ");

// console.log(finalString);

//Oppg4

//I did not understand this task. I understand im supposed to use the .replace() but not how.


//oppg5









    
 







 
 













