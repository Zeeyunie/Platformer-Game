function drawEnemy(enemy){

    stroke(0);
    strokeWeight(3*enemy.ind);
    //spikes
    fill(169,169,169);
    triangle(enemy.x-65*enemy.ind,enemy.y-55*enemy.ind,enemy.x-85*enemy.ind,enemy.y-85*enemy.ind,enemy.x-56*enemy.ind,enemy.y-67*enemy.ind);
    fill(0,0,0,100);
    triangle(enemy.x-56*enemy.ind,enemy.y-67*enemy.ind,enemy.x-85*enemy.ind,enemy.y-87*enemy.ind,enemy.x-45*enemy.ind,enemy.y-80*enemy.ind);
    fill(169,169,169);
    triangle(enemy.x-20*enemy.ind,enemy.y-95*enemy.ind,enemy.x-10*enemy.ind,enemy.y-125*enemy.ind,enemy.x-5*enemy.ind,enemy.y-100*enemy.ind);
    fill(0,0,0,100);
    triangle(enemy.x-5*enemy.ind,enemy.y-100*enemy.ind,enemy.x-8*enemy.ind,enemy.y-124*enemy.ind,enemy.x+10*enemy.ind,enemy.y-100*enemy.ind);
    fill(169,169,169);
    triangle(enemy.x+58*enemy.ind,enemy.y-59*enemy.ind,enemy.x+85*enemy.ind,enemy.y-80*enemy.ind,enemy.x+52*enemy.ind,enemy.y-70*enemy.ind);
    fill(0,0,0,100);
    triangle(enemy.x+58*enemy.ind,enemy.y-59*enemy.ind,enemy.x+87*enemy.ind,enemy.y-80*enemy.ind,enemy.x+65*enemy.ind,enemy.y-45*enemy.ind);
    //body
    fill(50,205,50,200);
    arc(enemy.x,enemy.y,150*enemy.ind,200*enemy.ind,180,0,CHORD);
    //eyes, if left -50, if right -0
    fill(255)
    push();
    translate(enemy.x-50*enemy.ind,enemy.y-30*enemy.ind);
    rotate(180/8);
    arc(0,0,40*enemy.ind,20*enemy.ind,0,180,CHORD);
    rotate(-2*180/8);
    arc(65*enemy.ind,25*enemy.ind,40*enemy.ind,20*enemy.ind,0,180,CHORD);
    pop();
    //bubbles
    fill(0,0,0,150);
    ellipse(enemy.x-35*enemy.ind,enemy.y-55*enemy.ind,5*enemy.ind,5*enemy.ind);
    ellipse(enemy.x-25*enemy.ind,enemy.y-60*enemy.ind,5*enemy.ind,5*enemy.ind);
    ellipse(enemy.x-20*enemy.ind,enemy.y-50*enemy.ind,10*enemy.ind,5*enemy.ind);
    ellipse(enemy.x-10*enemy.ind,enemy.y-70*enemy.ind,5*enemy.ind,5*enemy.ind);

    
    //transparent arc
    noStroke();
    fill(255,255,255,100);
    arc(enemy.x,enemy.y-10*enemy.ind,100*enemy.ind,130*enemy.ind,180,0,CHORD);
    
    //white bubble
    fill(255,255,255,225);
    push();
    translate(enemy.x+40*enemy.ind,enemy.y-60*enemy.ind);
    rotate(-180/4)
    ellipse(0,0,20*enemy.ind,30*enemy.ind);
    pop();
    
    if(enemy.x == enemy.end)
    {
        enemy.speed *= -1;
    }
    if(enemy.x == enemy.start)
    {
        enemy.speed *= -1;
    }
    enemy.x += enemy.speed;
    
    
    
}