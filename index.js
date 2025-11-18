//рисунок 
let div = document.querySelector('.drawing')
let color = false

div.addEventListener('mousedown',function (){
    color = true
})

div.addEventListener('mouseup',function (){
    color = false
})


div.addEventListener('mousemove', function (event) {
    if (!color) return

    console.log(event.clientX, event.clientY)

    const pixel = document.createElement('div');
    pixel.style.position = 'absolute';
    pixel.style.width = '2px';
    pixel.style.height = '2px';
    pixel.style.backgroundColor = 'white';
    pixel.style.left = event.clientX + 'px'; // ?
    pixel.style.top = event.clientY + 'px';  // ?
    
    div.appendChild(pixel);
})

//задание 2

let button = document.querySelector('.two')
let push = 0 
let colors = ['red', 'blue', 'gold', 'green', 'purple', 'orange' ]

button.addEventListener('click', function (){
    push++;

    if(push % 10 === 0){
        button.style.backgroundColor = 'red'
        button.style.backgroundColor = 'blue'
        button.style.backgroundColor = 'gold'
    }
        


    console.log(push)
})

//задание 3(таблица)

let table = document.querySelector('table')

table.addEventListener('click', function(e){
    if(e.target.tagName === 'TD')
    {
        if(e.target.style.backgroundColor ==='red')
        {
            e.target.style.backgroundColor = 'transparent';
            
        }
        else
        {
            e.target.style.backgroundColor = 'red'
        }
    }
})