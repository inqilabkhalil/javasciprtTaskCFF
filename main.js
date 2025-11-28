const persons = [
    {
        id: 1,
        firstname: "Dan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.1990",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 2,
        firstname: "Fan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.2005",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 3,
        firstname: "Frank",
        lastname: "Lion",
        image: "url",
        birthday: "10.05.1991",
        gender: "male",
        hobbie: ["walking", "basketball"],
        nationality: "syria",
        friends: ["", "", ""],
        residence: 10041
    },
    {
        id: 4,
        firstname: "Bilal",
        lastname: "Zakki",
        image: "url",
        birthday: "08.19.1999",
        gender: "female",
        hobbie: ["swimming", "walking"],
        nationality: "canda",
        friends: [325330, 325326],
        residence: 10012
    },
    {
        id: 10,
        firstname: "Omar",
        lastname: "Khaled",
        image: "url",
        birthday: "01.11.2001",
        gender: "male",
        hobbie: ["basketball", "swimming"],
        nationality: "jordan",
        friends: [],
        residence: 10041
    },
    {
        id: 11,
        firstname: "Maria",
        lastname: "Costa",
        image: "url",
        birthday: "02.24.1992",
        gender: "female",
        hobbie: ["traveling", "reading"],
        nationality: "portugal",
        friends: [325333],
        residence: 10025
    },
    {
        id: 12,
        firstname: "Eren",
        lastname: "Demir",
        image: "url",
        birthday: "05.10.1997",
        gender: "male",
        hobbie: ["gym", "movies"],
        nationality: "turkey",
        friends: [],
        residence: 10041
    },
    {
        id: 13,
        firstname: "Nora",
        lastname: "Schmidt",
        image: "url",
        birthday: "11.03.1989",
        gender: "female",
        hobbie: ["painting", "hiking"],
        nationality: "austria",
        friends: [325326, 325334],
        residence: 10010
    },
    {
        id: 14,
        firstname: "Hakim",
        lastname: "Rahman",
        image: "url",
        birthday: "03.03.1994",
        gender: "male",
        hobbie: ["football", "programming"],
        nationality: "morocco",
        friends: [],
        residence: 10014
    }
]

function getById(id) {
    for (let person of persons) {
        if (person.id === id) {
            return person;
        }
    }
}
function getByGender(str) {
    for (let person of persons) {
        if (person.gender === str) {
            console.log(person);
        }
    }
}

console.log(getById(10));

getByGender("male")
persons.unshift(true)
persons.push("inqilab")
persons.splice(5, 0, 'amazing', 'person', 'here')
console.log(persons);
persons.splice(5, 3)
console.log(persons);

function getMax(arr) {
    arr.sort((a, b) => a - b)
    return arr[arr.length - 1]
}
function findNumber(arr, target) {
    arr.forEach((item, index) => {
        if (item === target) {
            return index;
        }

    });
}

function sumNums(arr){
    let result = 0
    for(let t of arr){
        result +=t
    }
    return result 
}
function getMin(arr) {
    arr.sort((a, b) => a - b)
    return arr[0]
}
function polyndromFunc(str) {
    newStr = str.split('').reverse().join('')
    if (str === newStr) {
        return true
    }
    else {
        return false
    }
}