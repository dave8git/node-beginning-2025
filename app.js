// const os = require('os');
const fs = require('fs').promises;
// console.log('Platform: ', os.platform());
// console.log('Arch: ', os.arch());
// console.log('User', os.userInfo().username);

// fs.writeFile('outputfile.txt', data, (err) => {
//     if (err) throw err;
//     console.log('The file has been saved!');
//   });

const genders = ["M", "F"];
const maleNames = ["Andrew", "Dave", "Matthew", "Lester"];
const femaleNames = ["Susan", "Karen", "Jessica", "Jennifer"];
const lastNames = ["Johnson", "Ligma"];
const people = []; 

function randChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const gender = randChoice(genders);

for (let i = 0; i < 20; i++) {
    people.push({
        "gender": randChoice(genders),
        "name": (randChoice(genders) === "M" ? randChoice(maleNames) : randChoice(femaleNames)),
        "lastName": randChoice(lastNames),
        "age": Math.floor(Math.random() * (78 - 18) + 18)
    })
}

const peopleJson = JSON.stringify(people);

async function saveFile(data) {
    try {
        await fs.writeFile('identities.json', data);
        console.log('The file has been saved correctly!')
    } catch (err) {
        console.error('Something went wrong, please consult the log:', err);
    }
}

saveFile(peopleJson);