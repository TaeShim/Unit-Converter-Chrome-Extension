/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let btnEl = document.getElementById('btn')
let inputEl = document.getElementById('user-input')

conversion = [
    {
        id: 'lenRes',
        unit1: 'meters',
        unit2: 'feet',
        toUnit1: val => val * 3.281,
        toUnit2: val => val / 3.281
    },
    {
        id: 'volRes',
        unit1: 'litres',
        unit2: 'gallons',
        toUnit1: val => val * 0.264,
        toUnit2: val => val / 0.264
    },
    {
        id: 'massRes',
        unit1: 'kilograms',
        unit2: 'pounds',
        toUnit1: val => val * 2.204,
        toUnit2: val => val / 2.204
    }
]

window.addEventListener('DOMContentLoaded', () => {
    const saved = JSON.parse(localStorage.getItem('number'));
    if (saved) {
        inputEl.value = saved;
    }
});

btnEl.addEventListener('click', function() { 
    if (isNaN(parseFloat(inputEl.value))) {
        alert('Put a number lil bro')
        return
    }
    
    let value = parseFloat(inputEl.value) 
    
    if (JSON.parse(localStorage.getItem('number'))) {
        value = JSON.parse(localStorage.getItem('number'))
    }
 
    conversion.forEach(conv => {
        elementId = document.getElementById(conv.id)
        unit1 = conv.unit1
        unit2 = conv.unit2
 
        toUnit1 = conv.toUnit1(value).toFixed(2) 
        toUnit2 = conv.toUnit2(value).toFixed(2)
        
        elementId.textContent = `${value} ${unit2} = ${toUnit2} ${unit1} | ${value} ${unit1} = ${toUnit1} ${unit2}`  
    })
    
    localStorage.setItem('number', JSON.stringify(value))
})

