function saklar(params) {
    console.log(params);
    let lampu = document.getElementById ("lampu")
    
    if(params == "on"){
        lampu.src = 'on.png';
    }
    if(params == "off"){
        lampu.src = 'off.png';
    }
}