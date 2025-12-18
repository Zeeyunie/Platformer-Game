function createRain(){
    for ( var i =0 ; i < 1000 ; i ++){
        var rain = {};
        rain.x = random(0,width);
        rain.y = random(0,height);
        raining.push(rain);
        
    }
}

function drawRainyDay(){

    for ( var i =0 ; i < raining.length ; i ++){
    
        stroke('white');
        strokeWeight(0.5);
        line(raining[i].x,raining[i].y,raining[i].x-1,raining[i].y + 5);
        raining[i].x -= 1;
        raining[i].y += 5;
        
        if(raining[i].y > height)
        {
            raining[i].y = 0;
        }
        
        if(raining[i].x < 0)
        {
            raining[i].x = width;
        }
        
    }
}