var cat;


//    background(0,0,220);
//    fill("yellow");
//    rect(200,200,200,200);  
//    
//    fill(0);
//    noStroke();
//    textSize(20);
//    text(`${mouseX},${mouseY}`,mouseX, mouseY);
//    console.log(mouseX,mouseY);
    function drawCat(cat){
    //ears
    fill(0);
    triangle(cat.x,cat.y,cat.x+2*cat.ind,cat.y-15*cat.ind,cat.x+8*cat.ind,cat.y);
    triangle(cat.x-1*cat.ind,cat.y,cat.x-6*cat.ind,cat.y-13*cat.ind,cat.x-8*cat.ind,cat.y);
    
    
    //head
    ellipse(cat.x,cat.y+5*cat.ind,cat.size*cat.ind,cat.size*cat.ind);
    //body
    ellipse(cat.x+3*cat.ind,cat.y+28*cat.ind,23*cat.ind,40*cat.ind);
    
    //feet
    arc(cat.x-4*cat.ind,cat.y+48*cat.ind,15*cat.ind,15*cat.ind,PI,0,close);
    ellipse(cat.x-10.3*cat.ind,cat.y+45.9*cat.ind,4.5*cat.ind,4.5*cat.ind);
    
    //tail
    stroke(0);
    strokeWeight(2);
    beginShape()
    
    curveVertex(cat.x+3*cat.ind,cat.y+45*cat.ind);
    curveVertex(cat.x+8*cat.ind,cat.y+44*cat.ind);
    curveVertex(cat.x+8*cat.ind,cat.y+44*cat.ind);
    
    curveVertex(cat.x+17*cat.ind,cat.y+39*cat.ind);
    

    curveVertex(cat.x+19*cat.ind,cat.y+20*cat.ind);
    curveVertex(cat.x+24*cat.ind,cat.y+10*cat.ind);
    curveVertex(cat.x+29*cat.ind,cat.y+4*cat.ind);
    curveVertex(cat.x+29*cat.ind,cat.y+4*cat.ind);
    endShape();
    
    
}



