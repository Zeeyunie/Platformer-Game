function drawFlower(flower){
    fill(0);    
    //table
    line(flower.x,flower.y + 50*flower.ind,flower.x+10*flower.ind,flower.y+20*flower.ind);
    line(flower.x+35*flower.ind,flower.y+50*flower.ind,flower.x+25*flower.ind,flower.y+20*flower.ind);
    ellipse(flower.x+17*flower.ind,flower.y+15*flower.ind,40 * flower.ind,10 * flower.ind)
    
    //vase
    quad(flower.x,flower.y+10*flower.ind,flower.x+33*flower.ind,flower.y+10*flower.ind,flower.x+43*flower.ind,flower.y-21*flower.ind,flower.x-10*flower.ind,flower.y-21*flower.ind)
    
    //stalk
    line(flower.x+17*flower.ind,flower.y-22*flower.ind,flower.x+17*flower.ind,flower.y-70*flower.ind);
    
    //petals
    
    ellipse(flower.x+13*flower.ind,flower.y-70*flower.ind,flower.size-10 * flower.ind,20 *flower.ind);
    ellipse(flower.x+20*flower.ind,flower.y-70*flower.ind,flower.size-10*flower.ind,flower.size*flower.ind);
    
    ellipse(flower.x+2*flower.ind,flower.y-83*flower.ind,flower.size*flower.ind,flower.size-10*flower.ind);
    ellipse(flower.x+2*flower.ind,flower.y-88*flower.ind,flower.size*flower.ind,flower.size-10*flower.ind);
    
    ellipse(flower.x+32*flower.ind,flower.y-83*flower.ind,flower.size*flower.ind,flower.size-10*flower.ind);
    ellipse(flower.x+32*flower.ind,flower.y-88*flower.ind,flower.size*flower.ind,flower.size-10*flower.ind);
    
    ellipse(flower.x+13*flower.ind,flower.y-100*flower.ind,flower.size-10*flower.ind,flower.size*flower.ind);
    ellipse(flower.x+20*flower.ind,flower.y-100*flower.ind,flower.size-10*flower.ind,flower.size*flower.ind);
    
    //right leaf
    
    push();
    translate(flower.x+30*flower.ind,flower.y-45*flower.ind);
    rotate(-180/4.7)
    ellipse(0,0,flower.size+10*flower.ind,flower.size-10*flower.ind)
    pop();
    
    triangle(flower.x+39*flower.ind,flower.y-47*flower.ind,flower.x+34*flower.ind,flower.y-53*flower.ind,flower.x+45*flower.ind,flower.y-57*flower.ind);
    stroke(255);
    beginShape();
    strokeWeight(0.7);
    curveVertex(flower.x+18*flower.ind,flower.y-36*flower.ind);
    curveVertex(flower.x+18*flower.ind,flower.y-36*flower.ind);
    curveVertex(flower.x+24*flower.ind,flower.y-41*flower.ind);
    curveVertex(flower.x+28*flower.ind,flower.y-44*flower.ind);
    curveVertex(flower.x+32*flower.ind,flower.y-46*flower.ind);
    curveVertex(flower.x+37*flower.ind,flower.y-49*flower.ind);
    curveVertex(flower.x+37*flower.ind,flower.y-49*flower.ind);
    endShape();
    

    
    //left leaf
    noStroke()
    push();
    translate(flower.x+5*flower.ind,flower.y-45*flower.ind);
    rotate(180/4.7)
    ellipse(0,0,flower.size+10*flower.ind,flower.size-10*flower.ind);
    pop();
    triangle(flower.x-7*flower.ind,flower.y-52*flower.ind,flower.x-11*flower.ind,flower.y-58*flower.ind,flower.x-4*flower.ind,flower.y-55*flower.ind)
    
    stroke(255);
    beginShape();
    strokeWeight(0.7);
    curveVertex(flower.x+16*flower.ind,flower.y-37*flower.ind);
    curveVertex(flower.x+16*flower.ind,flower.y-37*flower.ind);
    curveVertex(flower.x+10*flower.ind,flower.y-42*flower.ind);
    curveVertex(flower.x+6*flower.ind,flower.y-45*flower.ind);
    curveVertex(flower.x+1*flower.ind,flower.y-49*flower.ind);
    curveVertex(flower.x+1*flower.ind,flower.y-49*flower.ind);
    endShape();
}