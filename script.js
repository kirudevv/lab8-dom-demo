const title = document.getElementById('title')
const nameInput = document.getElementById('nameInput')
const ageInput = document.getElementById('ageInput')
const emailInput = document.getElementById('emailInput')
const output = document.getElementById('output')

const description = document.querySelector('.description')
const button = document.querySelector('#btnClick')
button.addEventListener('click', () =>{
    let name =nameInput.value;
    let age = ageInput.value;
    let email = emailInput.value;

    output.innerHTML = `<h2>Button clicked</h2>`;

    if(age == 18) {
        output.innerHTML +=`<p>Welcome ${name}, you are an adult loose equality.`;
    }
    else{
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old.</p>`
    }

    if(age === 18) {
        output.innerHTML +=`<p>Welcome ${name}, you are an adult strict equality.`;
    }
    else{
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old.</p>`
    }

    if (name !== "" && age !== "" && email !== ""){
        output.innerHTML +=`<p>Hi I am ${name}, I am ${age} years old and my email is ${email}.</p>`
    }
    else{
        output.innerHTML += `<p>Please fill in all fields.</p>`
    }
});