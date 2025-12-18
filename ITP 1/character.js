function drawGameCharIsLeftAndIsFalling(){
     // add your jumping-left code

        noStroke();
        fill(0);
        ellipse(char.x_pos,char.y_pos,75 * index,75 * index);
        //stroke(255,218,185);
        noStroke();
        fill(255,218,185);
        ellipse(char.x_pos-14*index,char.y_pos,29* index ,29* index);
        ellipse(char.x_pos+14*index,char.y_pos,29* index ,29* index);

        beginShape();
        curveVertex(char.x_pos+42*index,char.y_pos-26*index);
        curveVertex(char.x_pos-25*index,char.y_pos+4*index);
        curveVertex(char.x_pos, char.y_pos + 18*index);
        curveVertex(char.x_pos+25*index,char.y_pos+4*index);
        curveVertex(char.x_pos-42*index,char.y_pos-26*index);
        endShape();


        beginShape();
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos+14*index,char.y_pos-13*index);
        curveVertex(char.x_pos, char.y_pos-10*index);
        curveVertex(char.x_pos-14*index,char.y_pos-13*index);
        curveVertex(char.x_pos-14 *index,char.y_pos+16*index,10*index,10*index);
        endShape();

        fill(0);
        ellipse(char.x_pos+15 *index,char.y_pos,10*index,10*index);
        ellipse(char.x_pos-18 *index,char.y_pos,10*index,10*index);

        noFill();
        stroke(255,0,0); 
        strokeWeight(5 * index);
        bezier (char.x_pos-24 * index, char.y_pos-28 * index,char.x_pos-10 * index, char.y_pos- 17 * index,char.x_pos+10 * index, char.y_pos-17* index,char.x_pos+24 * index, char.y_pos-28*index)

        fill(255,0,0);    
        beginShape(); 
        strokeWeight(1); 
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        vertex(char.x_pos+50 * index, char.y_pos-38*index);
        vertex(char.x_pos+40 * index, char.y_pos-30*index);
        vertex(char.x_pos+45 * index, char.y_pos-25*index);
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        endShape();

        fill(200,20,20); 
        noStroke();
        ellipse(char.x_pos+25 * index, char.y_pos-28*index, 7*index,10*index)

        //body
        fill(0);
        ellipse(char.x_pos,char.y_pos+65*index ,70 * index , 70 * index);

        //right hand
        noStroke(); push();
        translate(char.x_pos - 45* index,char.y_pos + 45* index);
        rotate(180/1.5);
        fill(0);
        ellipse(-20* index,-70* index,35* index,77* index);
        fill(255,218,185);
        ellipse(-20* index,-105* index,25* index,25* index);
        pop();

        //left hand
        push();
        translate(char.x_pos- 75* index,char.y_pos + 65* index);
        rotate(180/1.5);
        fill(0);
        ellipse(-30* index,-35* index,35* index,77* index);
        fill(255,218,185);
        ellipse(-30 * index,-5* index,25* index,25* index);
        pop();


        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(char.x_pos - 26 * index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 26* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 16* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 6* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        endShape();

        //left leg
        noStroke();
        push();
        translate(char.x_pos -60 * index,char.y_pos + 130* index);
        rotate(-180/1.1);
        fill(0);
        ellipse(-30* index,34* index,25* index,38* index);
        rotate(180/2)
        ellipse(24* index,40* index,25* index,39* index);
        pop();

        //right leg
        push();
        translate(char.x_pos -60* index,char.y_pos + 130* index);
        rotate(-180/1);
        fill(0);
        ellipse(-75* index,25* index,25* index,38* index);
        rotate(180/1.6)
        ellipse(42* index,75* index,25* index,39* index);
        pop();


}

function drawGameCharIsRightAndIsFalling(){
         // add your jumping-right code
        noStroke();
        fill(0);
        ellipse(char.x_pos,char.y_pos,75 * index,75 * index);
        //stroke(255,218,185);
        noStroke();
        fill(255,218,185);
        ellipse(char.x_pos-14*index,char.y_pos,29* index ,29* index);
        ellipse(char.x_pos+14*index,char.y_pos,29* index ,29* index);

        beginShape();
        curveVertex(char.x_pos+42*index,char.y_pos-26*index);
        curveVertex(char.x_pos-25*index,char.y_pos+4*index);
        curveVertex(char.x_pos, char.y_pos + 18*index);
        curveVertex(char.x_pos+25*index,char.y_pos+4*index);
        curveVertex(char.x_pos-42*index,char.y_pos-26*index);
        endShape();


        beginShape();
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos+14*index,char.y_pos-13*index);
        curveVertex(char.x_pos, char.y_pos-10*index);
        curveVertex(char.x_pos-14*index,char.y_pos-13*index);
        curveVertex(char.x_pos-14 *index,char.y_pos+16*index,10*index,10*index);
        endShape();

        fill(0);
        ellipse(char.x_pos+19 *index,char.y_pos,10*index,10*index);
        ellipse(char.x_pos-10 *index,char.y_pos,10*index,10*index);

        noFill(); 
        stroke(255,0,0); 
        strokeWeight(5  * index);
        bezier (char.x_pos-24 * index, char.y_pos-28 * index,char.x_pos-10 * index, char.y_pos- 17 * index,char.x_pos+10 * index, char.y_pos-17* index,char.x_pos+24 * index, char.y_pos-28*index)

        fill(255,0,0);
        strokeWeight(1);
        beginShape();  
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        vertex(char.x_pos+50 * index, char.y_pos-38*index);
        vertex(char.x_pos+40 * index, char.y_pos-30*index);
        vertex(char.x_pos+45 * index, char.y_pos-25*index);
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        endShape();

        fill(200,20,20); noStroke();
        ellipse(char.x_pos+25 * index, char.y_pos-28*index, 7*index,10*index)

        //body
        fill(0);
        ellipse(char.x_pos,char.y_pos+65*index ,70 * index , 70 * index);

        //right hand
        noStroke(); push();
        translate(char.x_pos + 30 * index,char.y_pos + 50 * index);
        rotate(-180/1.5);
        fill(0);
        ellipse(-5 * index ,0, 33* index,77 * index);
        fill(255,218,185);
        ellipse(-5 * index,27* index, 25* index,25 * index);
        pop();

        //left hand
        push();
        translate(char.x_pos- 75 * index ,char.y_pos + 65 * index);
        rotate(180/4);
        fill(0);
        ellipse(25* index,-30* index,35* index,77* index);
        fill(255,218,185);
        ellipse(25* index,4* index,25* index,25* index);
        pop();

        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(char.x_pos - 26 * index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 26* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 16* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 6* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        endShape();

        //left leg
        noStroke();
        push();
        translate(char.x_pos - 20 * index,char.y_pos + 100 * index);
        rotate(180/1.5);
        fill(0);
        ellipse(20* index,0* index,25* index,40* index);
        rotate(180/2.5)
        ellipse(-5 * index,-10* index,25* index,42* index);
        pop();


        //right leg
        push();
        translate(char.x_pos - 15 * index,char.y_pos + 90 * index);
        rotate(180/1.6);
        fill(0);
        ellipse(17* index,-30 * index,25 * index,40 * index);
        rotate(180/2.5)
        ellipse(-35 * index,-15 * index,25 * index, 45* index);
        pop();

        
}

function drawGameCharIsLeft(){
      // add your walking left code
        noStroke();
        fill(0);
        ellipse(char.x_pos,char.y_pos,75 * index,75 * index);
        //stroke(255,218,185);
        noStroke();
        fill(255,218,185);
        ellipse(char.x_pos-14*index,char.y_pos,29* index ,29* index);
        ellipse(char.x_pos+14*index,char.y_pos,29* index ,29* index);

        beginShape();
        curveVertex(char.x_pos+42*index,char.y_pos-26*index);
        curveVertex(char.x_pos-25*index,char.y_pos+4*index);
        curveVertex(char.x_pos, char.y_pos + 18*index);
        curveVertex(char.x_pos+25*index,char.y_pos+4*index);
        curveVertex(char.x_pos-42*index,char.y_pos-26*index);
        endShape();


        beginShape();
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos+14*index,char.y_pos-13*index);
        curveVertex(char.x_pos, char.y_pos-10*index);
        curveVertex(char.x_pos-14*index,char.y_pos-13*index);
        curveVertex(char.x_pos-14 *index,char.y_pos+16*index,10*index,10*index);
        endShape();

        fill(0);
        ellipse(char.x_pos+15 *index,char.y_pos,10*index,10*index);
        ellipse(char.x_pos-20 *index,char.y_pos,10*index,10*index);

        noFill(); 
        stroke(255,0,0); 
        strokeWeight(5  * index);
        bezier (char.x_pos-24 * index, char.y_pos-28 * index,char.x_pos-10 * index, char.y_pos- 17 * index,char.x_pos+10 * index, char.y_pos-17* index,char.x_pos+24 * index, char.y_pos-28*index)

        fill(255,0,0);
        strokeWeight(1);     
        beginShape(); 
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        vertex(char.x_pos+50 * index, char.y_pos-38*index);
        vertex(char.x_pos+40 * index, char.y_pos-30*index);
        vertex(char.x_pos+45 * index, char.y_pos-25*index);
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        endShape();

        fill(200,20,20); 
        noStroke();
        ellipse(char.x_pos+25 * index, char.y_pos-28*index, 7*index,10*index)

        //body
        fill(0);
        ellipse(char.x_pos,char.y_pos+65*index ,70 * index , 70 * index);


        //left hand
        push();
        translate(char.x_pos- 80* index,char.y_pos + 65* index);
        rotate(180/2);
        fill(0);
        ellipse(-15* index,-42* index,30* index,72* index);
        fill(255,218,185);
        ellipse(-15* index,-12* index,20* index,20* index);
        pop();

        //right hand
        noStroke(); push();
        translate(char.x_pos + 35* index,char.y_pos + 65* index);
        rotate(-180/2);
        fill(0);
        ellipse(-15* index,-70* index,30* index,65* index);
        fill(255,218,185);
        ellipse(-15* index,-105* index,25* index,25* index);
        pop();

        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(char.x_pos - 26 * index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 26* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 16* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 6* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        endShape();

        //left leg
        noStroke();
        push();
        translate(char.x_pos - 20* index,char.y_pos + 100* index);
        rotate(180/5);
        fill(0);
        ellipse(5* index,10* index,26* index,42* index);
        pop();


        //right leg
        push();
        translate(char.x_pos + 12* index,char.y_pos + 97* index);
        rotate(-180/1.5);
        fill(0);
        ellipse(-21* index,6* index,25* index,38* index);
        rotate(180/2.5)
        ellipse(-8* index,11* index,25* index,39* index);
        pop();

}

function drawGameCharIsRight(){
     // add your walking right code
        noStroke();
        fill(0);
        ellipse(char.x_pos,char.y_pos,75 * index,75 * index);
        noStroke();
        fill(255,218,185);
        ellipse(char.x_pos-14*index,char.y_pos,29* index ,29* index);
        ellipse(char.x_pos+14*index,char.y_pos,29* index ,29* index);

        beginShape();
        curveVertex(char.x_pos+42*index,char.y_pos-26*index);
        curveVertex(char.x_pos-25*index,char.y_pos+4*index);
        curveVertex(char.x_pos, char.y_pos + 18*index);
        curveVertex(char.x_pos+25*index,char.y_pos+4*index);
        curveVertex(char.x_pos-42*index,char.y_pos-26*index);
        endShape();


        beginShape();
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos+14*index,char.y_pos-13*index);
        curveVertex(char.x_pos, char.y_pos-10*index);
        curveVertex(char.x_pos-14*index,char.y_pos-13*index);
        curveVertex(char.x_pos-14 *index,char.y_pos+16*index,10*index,10*index);
        endShape();

        fill(0);
        ellipse(char.x_pos+19 *index,char.y_pos,10*index,10*index);
        ellipse(char.x_pos-10 *index,char.y_pos,10*index,10*index);


        stroke(255,0,0); 
        strokeWeight(5  * index);
        noFill();  
        bezier (char.x_pos-24 * index, char.y_pos-28 * index,char.x_pos-10 * index, char.y_pos- 17 * index,char.x_pos+10 * index, char.y_pos-17* index,char.x_pos+24 * index, char.y_pos-28*index)

        fill(255,0,0);    
        strokeWeight(1);    
        beginShape();  
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        vertex(char.x_pos+50 * index, char.y_pos-38*index);
        vertex(char.x_pos+40 * index, char.y_pos-30*index);
        vertex(char.x_pos+45 * index, char.y_pos-25*index);
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        endShape();

        fill(200,20,20); noStroke();
        ellipse(char.x_pos+25 * index, char.y_pos-28*index, 7*index,10*index)

        //body
        fill(0);
        ellipse(char.x_pos,char.y_pos+65*index ,70 * index , 70 * index);


        //left hand
        push();
        translate(char.x_pos- 85 * index,char.y_pos + 65 * index);
        rotate(-180/2);
        fill(0);
        ellipse(-5 * index ,110 * index,35 * index,77 * index);
        fill(255,218,185);
        ellipse(-5 * index,147 * index,25 * index,25 * index);
        pop();

        //right hand
        noStroke(); push();
        translate(char.x_pos + 35 * index,char.y_pos + 60 * index);
        rotate(-180/2);
        fill(0);
        ellipse(15 * index,-10 * index,33 * index,77* index);
        fill(255,218,185);
        ellipse(16 * index,20 * index,25 * index,25 * index);
        pop();


        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(char.x_pos - 26 * index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 26* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 16* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 6* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        endShape();

        //left leg
        noStroke();
        push();
        translate(char.x_pos - 20 * index,char.y_pos + 100 * index);
        rotate(180/1.5);
        fill(0);
        ellipse(18* index,7* index,25* index,40* index);
        rotate(180/2.5)
        ellipse(0.2* index,-5* index,25* index,40* index);
        pop();


        //right leg
        push();
        translate(char.x_pos + 15 * index,char.y_pos + 100 * index);
        rotate(-180/5);
        fill(0);
        ellipse(0 * index,10 * index,25 * index,50 * index);
        pop();

}

function drawGameCharIsFallingOrIsPlummeting(){
            // add your jumping facing forwards code
        noStroke();
        fill(0);
        ellipse(char.x_pos,char.y_pos,75 * index,75 * index);
        noStroke();
        fill(255,218,185);
        ellipse(char.x_pos-14*index,char.y_pos,29* index ,29* index);
        ellipse(char.x_pos+14*index,char.y_pos,29* index ,29* index);

        beginShape();
        curveVertex(char.x_pos+42*index,char.y_pos-26*index);
        curveVertex(char.x_pos-25*index,char.y_pos+4*index);
        curveVertex(char.x_pos, char.y_pos + 18*index);
        curveVertex(char.x_pos+25*index,char.y_pos+4*index);
        curveVertex(char.x_pos-42*index,char.y_pos-26*index);
        endShape();


        beginShape();
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos, char.y_pos+10*index);
        curveVertex(char.x_pos+14*index,char.y_pos-13*index);
        curveVertex(char.x_pos, char.y_pos-10*index);
        curveVertex(char.x_pos-14*index,char.y_pos-13*index);
        curveVertex(char.x_pos-14 *index,char.y_pos+16*index,10*index,10*index);
        endShape();

        fill('black');
        ellipse(char.x_pos+15 *index,char.y_pos,10*index,10*index);
        ellipse(char.x_pos-13 *index,char.y_pos,10*index,10*index);

        noFill(); 
        stroke(255,0,0); 
        strokeWeight(5 * index);
        bezier (char.x_pos-24 * index, char.y_pos-28 * index,char.x_pos-10 * index, char.y_pos- 17 * index,char.x_pos+10 * index, char.y_pos-17* index,char.x_pos+24 * index, char.y_pos-28*index)

        fill(255,0,0);
        strokeWeight(1);    
        beginShape();  
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        vertex(char.x_pos+50 * index, char.y_pos-38*index);
        vertex(char.x_pos+40 * index, char.y_pos-30*index);
        vertex(char.x_pos+45 * index, char.y_pos-25*index);
        vertex(char.x_pos+24 * index, char.y_pos-28*index);
        endShape();

        fill(200,20,20); 
        noStroke();
        ellipse(char.x_pos+25 * index, char.y_pos-28*index, 7*index,10*index)

        //body
        fill(0);
        ellipse(char.x_pos,char.y_pos+65*index ,70 * index , 70 * index);


        //left hand
        push();
        translate(char.x_pos- 40* index,char.y_pos + 80* index);
        rotate(-180/4);
        fill(0);
        ellipse(25* index,-30* index,35* index,77* index);
        fill(255,218,185);
        ellipse(25* index,-60* index,25* index,25* index);
        pop();


        //right hand
        noStroke(); 
        push();
        translate(char.x_pos + 35* index,char.y_pos + 40* index);
        rotate(180/4);
        fill(0);
        ellipse(5* index,0* index,35* index,77* index);
        fill(255,218,185);
        ellipse(5* index,-30* index,25* index,25* index);
        pop();


        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(char.x_pos - 26 * index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 26* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 16* index,char.y_pos + 82* index);
        curveVertex(char.x_pos - 6* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 4* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        curveVertex(char.x_pos + 24* index,char.y_pos + 82* index);
        endShape();

        //left leg
        noStroke();
        push();
        translate(char.x_pos -19 * index,char.y_pos + 100 * index);
        rotate(180/2.3);
        fill(0);
        ellipse(20* index,10* index,25* index,40* index);
        rotate(180/2)
        ellipse(-5 * index,-5* index,25* index,42* index);
        pop();


        //right leg
        push();
        translate(char.x_pos -60* index,char.y_pos + 130* index);
        rotate(-180);
        fill(0);
        ellipse(-75* index,25* index,25* index,38* index);   
        rotate(180/1.6)
        ellipse(42* index,75* index,25* index,39* index);
        pop();


}
function drawGameCharIsStandingFront(x,y,ind){
     // add your standing front facing code
        noStroke();
        fill(0);
        ellipse(x,y,75 * ind,75 * ind);
        noStroke();
        fill(255,218,185);
        ellipse(x-14*ind,y,29* ind ,29* ind);
        ellipse(x+14*ind,y,29* ind ,29* ind);

        beginShape();
        curveVertex(x+42*ind,y-26*ind);
        curveVertex(x-25*ind,y+4*ind);
        curveVertex(x, y + 18*ind);
        curveVertex(x+25*ind,y+4*ind);
        curveVertex(x-42*ind,y-26*ind);
        endShape();


        beginShape();
        curveVertex(x, y+10*ind);
        curveVertex(x, y+10*ind);
        curveVertex(x+14*ind,y-13*ind);
        curveVertex(x, y-10*ind);
        curveVertex(x-14*ind,y-13*ind);
        curveVertex(x-14 *ind,y+16*ind,10*ind,10*ind);
        endShape();

        fill(0);
        ellipse(x+15 *ind,y,10*ind,10*ind);
        ellipse(x-13 *ind,y,10*ind,10*ind);

        noFill(); 
        stroke(255,0,0); 
        strokeWeight(5 * ind);
        bezier (x-24 * ind, y-28 * ind,x-10 * ind, y- 17 * ind,x+10 * ind, y-17* ind,x+24 * ind, y-28*ind)

        fill(255,0,0); 
        strokeWeight(1);    
        beginShape();  
        vertex(x+24 * ind, y-28*ind);
        vertex(x+50 * ind, y-38*ind);
        vertex(x+40 * ind, y-30*ind);
        vertex(x+45 * ind, y-25*ind);
        vertex(x+24 * ind, y-28*ind);
        endShape();

        fill(200,20,20); 
        noStroke();
        ellipse(x+25 * ind, y-28*ind, 7*ind,10*ind);

        //body
        fill(0);
        ellipse(x,y+65*ind ,70 * ind , 70 * ind);


        //left hand
        push();
        translate(x- 70* ind,y + 65* ind);
        rotate(180/4);
        fill(0);
        ellipse(25* ind,-30* ind,35* ind,77* ind);
        fill(255,218,185);
        ellipse(25* ind,0* ind,25* ind,25* ind);
        pop();


        //right hand
        noStroke(); 
        push();
        translate(x + 25* ind,y + 65* ind);
        rotate(-180/4);
        fill(0);
        ellipse(5* ind,0* ind,35* ind,77* ind);
        fill(255,218,185);
        ellipse(5* ind,30* ind,25* ind,25* ind);
        pop();


        stroke(255,0,0);
        strokeWeight(3);
        beginShape()
        curveVertex(x - 26 * ind,y + 82* ind);
        curveVertex(x - 26* ind,y + 82* ind);
        curveVertex(x - 16* ind,y + 82* ind);
        curveVertex(x - 6* ind,y + 82* ind);
        curveVertex(x + 4* ind,y + 82* ind);
        curveVertex(x + 4* ind,y + 82* ind);
        curveVertex(x + 24* ind,y + 82* ind);
        curveVertex(x + 24* ind,y + 82* ind);
        endShape();

        //left leg
        noStroke();
        push();
        translate(x - 20 * ind,y + 90* ind);
        fill(0);
        ellipse(5* ind,15* ind,25* ind,40* ind);
        pop();


        //right leg
        push();
        translate(x + 15* ind,y + 90* ind);
        fill(0);
        ellipse(-2* ind,15* ind,25* ind,40* ind);
        pop();

        
}
function drawNinjaConrgats(x,y,ind){
    noStroke();
    fill(0);
    ellipse(x,y,75 * ind,75 * ind);
    //stroke(255,218,185);
    noStroke();
    fill(255,218,185);
    ellipse(x-14*ind,y,29* ind ,29* ind);
    ellipse(x+14*ind,y,29* ind ,29* ind);
    
    beginShape();
    curveVertex(x+42*ind,y-26*ind);
    curveVertex(x-25*ind,y+4*ind);
    curveVertex(x, y + 18*ind);
    curveVertex(x+25*ind,y+4*ind);
    curveVertex(x-42*ind,y-26*ind);
    endShape();
    
    
    beginShape();
    curveVertex(x, y+10*ind);
    curveVertex(x, y+10*ind);
    curveVertex(x+14*ind,y-13*ind);
    curveVertex(x, y-10*ind);
    curveVertex(x-14*ind,y-13*ind);
    curveVertex(x-14 *ind,y+16*ind,10*ind,10*ind);
    endShape();
    
    fill('black');
    ellipse(x+15 *ind,y,10*ind,10*ind);
    ellipse(x-13 *ind,y,10*ind,10*ind);
    
    noFill(); stroke('red'); strokeWeight(5 * ind);
    bezier (x-24 * ind, y-28 * ind,x-10 * ind, y- 17 * ind,x+10 * ind, y-17* ind,x+24 * ind, y-28*ind)
    
    beginShape(); strokeWeight(1); fill('red');
    vertex(x+24 * ind, y-28*ind);
    vertex(x+50 * ind, y-38*ind);
    vertex(x+40 * ind, y-30*ind);
    vertex(x+45 * ind, y-25*ind);
    vertex(x+24 * ind, y-28*ind);
    endShape();
    
    fill(200,20,20); noStroke();
    ellipse(x+25 * ind, y-28*ind, 7*ind,10*ind)
    
    fill(255,218,185);
    stroke(0);
    ellipse(x-15* ind,y+50* ind,20* ind,20* ind);
    ellipse(x-35* ind,y+35* ind,50* ind,40* ind);
    stroke(0);
    line(x-50* ind,y+51* ind,x-50* ind,y+45* ind);
    line(x-40* ind,y+53* ind,x-40* ind,y+45* ind);
    line(x-30* ind,y+53* ind,x-30* ind,y+45* ind);
}

function drawNinjaSad(x,y,ind){
    fill(0,191,255,200);
    ellipse(x-32,y+74,30,15);
    ellipse(x+30,y+73,30,15);
    stroke('white');
    strokeWeight(0.5);
    curve(x-60,y+6,x-45,y+72,x-20,y+76,x-30,y+61);
    curve(x-48,y-1,x+38,y+68,x+18,y+74,x+7,y+27);
    noStroke();
    fill(0);
    ellipse(x,y,75 * ind,75 * ind);
    //stroke(255,218,185);
    noStroke();
    fill(255,218,185);
    ellipse(x-14*ind,y,29* ind ,29* ind);
    ellipse(x+14*ind,y,29* ind ,29* ind);
    
    beginShape();
    curveVertex(x+42*ind,y-26*ind);
    curveVertex(x-25*ind,y+4*ind);
    curveVertex(x, y + 18*ind);
    curveVertex(x+25*ind,y+4*ind);
    curveVertex(x-42*ind,y-26*ind);
    endShape();
    
    
    beginShape();
    curveVertex(x, y+10*ind);
    curveVertex(x, y+10*ind);
    curveVertex(x+14*ind,y-13*ind);
    curveVertex(x, y-10*ind);
    curveVertex(x-14*ind,y-13*ind);
    curveVertex(x-14 *ind,y+16*ind,10*ind,10*ind);
    endShape();
    
    fill('black');
    arc(x+15 *ind,y,10*ind,10*ind,180,0,CHORD);
    arc(x-13 *ind,y,10*ind,10*ind,180,0,CHORD);
        
    
    noFill(); stroke('red'); strokeWeight(5 * ind);
    bezier (x-24 * ind, y-28 * ind,x-10 * ind, y- 17 * ind,x+10 * ind, y-17* ind,x+24 * ind, y-28*ind)
    
    beginShape(); strokeWeight(1); fill('red');
    vertex(x+24 * ind, y-28*ind);
    vertex(x+50 * ind, y-38*ind);
    vertex(x+40 * ind, y-30*ind);
    vertex(x+45 * ind, y-25*ind);
    vertex(x+24 * ind, y-28*ind);
    endShape();
    
    fill(200,20,20); noStroke();
    ellipse(x+25 * ind, y-28*ind, 7*ind,10*ind)
    
    fill(0,191,255,200);
    rect(x-30,y-1,10,75);
    rect(x+25,y-1,10,75);
}