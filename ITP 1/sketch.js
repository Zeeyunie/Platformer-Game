/*

The Game Project

1 - Background Scenery

Use p5 drawing functions such as rect, ellipse, line, triangle and
point to draw the scenery as set out in the code comments. The items
should appear next to the text titles.

Each bit of scenery is worth two marks:

0 marks = not a reasonable attempt
1 mark = attempted but it's messy or lacks detail
2 marks = you've used several shape functions to create the scenery

I've given titles and chosen some base colours, but feel free to
imaginatively modify these and interpret the scenery titles loosely to
match your game theme.


WARNING: Do not get too carried away. If you're shape takes more than 5 lines
of code to draw then you've probably over done it.


*/
var cat;
var gameCharInWorldx;
var floorPos_y;
var trees_y;
var trees_x;
var clouds_x;
var clouds;
var mountains;
var tokens;
var canyons;
var char;
var index; 
var isLeft;
var isRight;
var game_score;
var flagpole;
var lives;
var isFalling; //game char jump and fall onto ground
var isPlummeting; // game char fall into Canyon and game over
var windowOn = false;
var endAnimation;
var endEmitter1;
var endEmitter2;
var buildings;
var background_buildings;
var platforms;
var gameWin=false;
var gameOver;
var isContact=false;
var onPlatform=false;
var flower;
var window2On=false;
var Tokens;
var flag_y_pos;
var token;
var token_setup;
var ind;
var enemy;
var jumpSound;
var whirlingSound;
var collectSound;
var loseSound;
var winSound;

var whirlingSoundisPlaying;
var winningSoundisPlaying;
function preload()
{
    soundFormats("mp3");
    jumpSound=loadSound("assests/jump2.mp3");
    jumpSound.setVolume(0.5);
    whirlingSound=loadSound("assests/whirling.mp3");
    collectSound=loadSound("assests/collect.mp3");
    loseSound=loadSound("assests/lose.mp3");
    winSound=loadSound("assests/win.mp3");
}
function setup()
{
    createCanvas(1024, 576);
    floorPos_y = 400;
    //original floorpos is 432
    lives = 3;

    gameOver = false;
    if(!gameOver)
    {   
        startGame();
    }
        

    raining = [];
    createRain();
    token_setup = [];
    token = [{x: 450, y:360}, {x:250, y: 360}, {x:870, y:300} , {x:1100,y:360}, {x:1450,y:360}];
    ind = 0.3;
    for(var i = 0; i< token.length; i++)
    {
        var temporary_item = new TOKEN (token[i].x, token[i].y);
        temporary_item.isFound=false;
        temporary_item.isWhirling = true;
        token_setup.push(temporary_item);
    }

    
}

function startGame(){
    if(gameOver ||gameWin){
        lives=3;
    }
    
    if(lives==3||lives==0){
        token_setup = [];
        token = [{x: 450, y:360}, {x:250, y: 360}, {x:870, y:300} , {x:1100,y:360}, {x:1450,y:360}];
        ind = 0.3;
        for(var i = 0; i< token.length; i++)
        {
            var temporary_item = new TOKEN (token[i].x, token[i].y);
            temporary_item.isFound=false;
            token_setup.push(temporary_item);
        }
    }
    endEmitter1=new Emitter(1400,floorPos_y,0,-1,10,color(200,0,0));
    endEmitter1.startEmitter(200,100);
    
    endEmitter2=new Emitter(1800,floorPos_y,0,-1,10,color(200,0,0));
    endEmitter2.startEmitter(200,100);
    endAnimation=0;
    gameWin=false;
    gameOver = false;
    clouds=[{pos_x:150,pos_y:130,size:35},
            {pos_x:300,pos_y:130,size:50},
            {pos_x:479,pos_y:130,size:35},
            {pos_x:-100,pos_y:130,size:50}
           ];
    mountains=[
        {mpos_x:550,mpos_y:576},
        {mpos_x:1050,mpos_y:576},
        {mpos_x:-500,mpos_y:576}
    ];
    trees_y=[{ly_pos:300},{ly_pos:290},{ly_pos:285},{ly_pos:285},{ly_pos:300}];
    trees_x=[{lx_pos:900},{lx_pos:800},{lx_pos:90},{lx_pos:-100},{lx_pos:1250}];
    canyons=[{cpos_x:10,cpos_y:floorPos_y},{cpos_x:450,cpos_y:floorPos_y},{cpos_x:890,cpos_y:floorPos_y},{cpos_x:-800,cpos_y:floorPos_y},{cpos_x:-870,cpos_y:floorPos_y},{cpos_x:-940,cpos_y:floorPos_y}];

    flagpole = { x_pos : 1600 , isReached : false}; 
   
    angleMode(DEGREES);
    

    enemy=[{x:300,y:400,ind:0.4,start: 250, end : 350, speed : 1},{x:800,y:400,ind:0.4,start: 750, end : 850, speed : 1}]
    cat = [{x:20 , y : 482, size : 20 , ind:0.3}]
    flower = [{x : 680, y : 500 , size : 20 ,ind : 0.7}]
    char={x_pos: 0, y_pos :310};
    buildings =[{ x: 200, y : 520}, {x: -240, y : 520}, {x:-1120,y:520}, { x : 565, y : 520}, {x :-1400, y :520}, {x:-1750,y:520},{x:-1950,y:520}];
    platforms = {x:-680,y:520};
    background_buildings = [{x :-240 , y : 300}, {x:200,y:300}, {x:200, y : 130}, {x:-240,y:130}]
    gameCharInWorldx=0;
    index=0.45;
    gameChar_width=15;
    isLeft=false;
    isRight=false;
    isFalling=false;
    isPlummeting=false;
    scrollPos=0
    cameraPos=0;
    if(lives==0||lives==3){
        game_score=0;
    }

    
    whirlingSoundisPlaying = false;
    winningSoundisPlaying=false;
    flag_y_pos = 400;

}
function checkIfGameCharIsOnCanyons(){
    for (var i = 0; i < canyons.length; i ++){  

        //check if game char is on the floor
        var cond1 = char.y_pos + 53 == floorPos_y;
        //check if game char is from the left of the canyon
        var cond2 = char.x_pos - gameChar_width/2>canyons[i].cpos_x + 70;
        //check if game char is from the right of the canyon
        var cond3 = char.x_pos + gameChar_width/2<(canyons[i].cpos_x +150);


        if (cond1 && cond2 && cond3){
            isPlummeting=true;
            lives--;

        }
    }

}

function draw()
{

    if(gameOver||gameWin)
    {
        
        return;

    };  
    
  
    scrollPos=gameCharInWorldx-width/2;
    background('#214451');
    // game score
    
    push();
    
    translate(-scrollPos,0);
    noStroke();
    drawMountains();
    
    for (var i = 0 ; i < buildings.length; i ++){
    drawBuilding(buildings[i]);
    }
    
    drawPlatforms();
    drawWindow();
    drawWindow2();
    
    drawCanyons();
    drawFlagpole();
    checkFlagpole();

    //clouds
    for (var i = 0 ; i < clouds.length ; i ++){
        drawClouds(clouds[i]);
        clouds[i].pos_x+=random(1,2);
    }
    
    drawBackgroundBuilding();
    
    //door
    fill(176,196,222)
    rect(20,320,50,80)
    ellipse(60,360,10,10)
    
    drawBillboard();
    drawToken();
    for ( var i =0 ; i < enemy.length ; i ++){
    drawEnemy(enemy[i]);
    }
    //moon
    fill('#ffe737');
    ellipse(-350,100,70,70);
    fill('#214451');
    ellipse(-330,100,70,70);
    
    //INTERACTION CODES//
    checkIfGameCharIsOnCanyons();  
       
    
    //MOVING CODES//
    
    
    
    if(char.y_pos + 53<floorPos_y)
    {

        if(!onPlatform)
            {
                isFalling=true;
                char.y_pos +=1;
            }
        
    }
    else
    {
        isFalling = false;
    }
    
    
    if(isPlummeting){
        char.y_pos+=20;
  
    }
    


    if(isLeft==true){
       
            gameCharInWorldx=char.x_pos-=3; 
        
    }
    else if(isRight==true){   
                gameCharInWorldx=char.x_pos+=3;
        
    }

    //the game character
    
    
    if(isLeft && isFalling)
    {
        drawGameCharIsLeftAndIsFalling();
    }
    else if(isRight && isFalling)
    {
        drawGameCharIsRightAndIsFalling();
    }
    else if(isLeft)
    {
      drawGameCharIsLeft();
    }
    else if(isRight)
    {
       drawGameCharIsRight();
    }
 
    else if(isFalling || isPlummeting)
    {
        drawGameCharIsFallingOrIsPlummeting();
    }
    else
    {
       drawGameCharIsStandingFront(char.x_pos,char.y_pos,index);
        
    }
    
    drawEndParticles();
    pop();
    checkIfEnemyInContact(); 
    drawGameScore();
    drawLifeTokens();
    checkPlayerDie();
    drawRainyDay();
    
    if(flagpole.isReached==true){
        endAnimation++;
        drawGameWin();
    }
   
    checkContact();
    
    if(isContact)
    {
        var d = abs((char.y_pos+ 53 )-(platforms.y-170))
        if(d <10)
        {
            onPlatform = true;
            isFalling = false;
        }
        
        else
        {
            onPlatform = false;
        }

    }
}

function drawCanyons(){
        noStroke();
        for (var i = 0 ;  i < canyons.length ; i ++){
        fill('#214451');
        rect(canyons[i].cpos_x + 70,canyons[i].cpos_y,80,canyons[i].cpos_y+144);
    }

}
function drawMountains(){
        for (var i=0 ; i< mountains.length ; i ++){
        //back mountain
        fill(210,180,140,100);
        triangle(mountains[i].mpos_x+90,mountains[i].mpos_y,mountains[i].mpos_x+270,mountains[i].mpos_y-380,mountains[i].mpos_x+450,mountains[i].mpos_y);
        //front mountain
        fill(153,76,0,100);
        triangle(mountains[i].mpos_x,mountains[i].mpos_y,mountains[i].mpos_x+210 ,mountains[i].mpos_y-400,mountains[i].mpos_x+380,mountains[i].mpos_y);
        fill(255,0,0,100);
        ellipse(mountains[i].mpos_x,mountains[i].mpos_y,5,5);
    }
}

function drawToken(){
    var smallDist=5000;

        for (var i =0; i < token_setup.length ; i ++)
        {
            if(token_setup[i].isFound==false)
            {
                token_setup[i].draw();
                token_setup[i].update();
            
                var d1 = dist(char.x_pos,char.y_pos,token_setup[i].x,token_setup[i].y);
                
                if(d1 < 40)
                {
                    token_setup[i].isFound=true;
                    game_score++;
                    collectSound.play();
                }
                
            }
            var d=dist(char.x_pos,char.y_pos,token_setup[i].x,token_setup[i].y);
            if(d<smallDist&&!token_setup[i].isFound){
                smallDist=d;
            }
        
        }
    
    if(smallDist>40&&smallDist<100){
        if(!whirlingSoundisPlaying)
        {
            whirlingSound.play();
            whirlingSoundisPlaying = true;
        }
    }
    else{
        whirlingSoundisPlaying = false;
    }
    
    ;
}
function drawClouds(t_cloudX){
    fill(0);
    ellipse(t_cloudX.pos_x + 15, t_cloudX.pos_y,t_cloudX.size,t_cloudX.size);
    ellipse(t_cloudX.pos_x + 35, t_cloudX.pos_y,t_cloudX.size+15,t_cloudX.size+15);
    ellipse(t_cloudX.pos_x + 55 , t_cloudX.pos_y,t_cloudX.size,t_cloudX.size);
    fill(255,255,255);
    ellipse(t_cloudX.pos_x, t_cloudX.pos_y,t_cloudX.size,t_cloudX.size);
    ellipse(t_cloudX.pos_x + 25 , t_cloudX.pos_y,t_cloudX.size+15,t_cloudX.size+15);
    ellipse(t_cloudX.pos_x + 50 , t_cloudX.pos_y,t_cloudX.size,t_cloudX.size);

}

function drawGameScore(){
    var tokenpos_x=120;
    var tokenpos_y=20;
    fill(169,169,169);
    noStroke();
    beginShape();
    vertex(tokenpos_x-10, tokenpos_y+20);
    vertex(tokenpos_x, tokenpos_y+40);
    vertex(tokenpos_x+10, tokenpos_y+20);
    vertex(tokenpos_x+30, tokenpos_y+10);
    vertex(tokenpos_x+10, tokenpos_y+2);
    vertex(tokenpos_x, tokenpos_y-20);
    vertex(tokenpos_x-10,tokenpos_y+2);
    vertex(tokenpos_x-30, tokenpos_y+10);
    endShape();
    stroke(255);
    fill('#214451')
    //anchor
    ellipse(tokenpos_x,tokenpos_y+10,10);
    noStroke();
    fill(0);
    textSize(25);
    text("Score:" , 10,40);
    text("x " + game_score,155,40);
}

function drawFlagpole(){
    fill(125);
    rect(flagpole.x_pos-25,floorPos_y-300,20,300);
    rect(flagpole.x_pos-50,floorPos_y-50,100,50);
    ellipse(flagpole.x_pos-15,floorPos_y-310,30,30);
    if(flagpole.isReached){
        push();
        flag_y_pos -=3;
        
        
        fill('red');
        triangle(flagpole.x_pos-10,flag_y_pos-50,flagpole.x_pos+35,flag_y_pos-80,flagpole.x_pos-10,flag_y_pos-100);

        //GOAL BANNER
        stroke(0);
        rect(flagpole.x_pos,410,50,200);
        fill('yellow');
        textSize(25);
        text('G ' , flagpole.x_pos+15,440);
        text('O ' , flagpole.x_pos+15,470);
        text('A ' , flagpole.x_pos+15,500);
        text('L ' , flagpole.x_pos+18,530);
        text('! ' , flagpole.x_pos+20,560);
        //Ninja Banner
        fill('#bbe5e2');
        rect(flagpole.x_pos-400, 411 ,100,200);
        drawGameCharIsStandingFront(flagpole.x_pos-350, 450 ,0.3);
        pop();
    }  else{
    fill('red')
    triangle(flagpole.x_pos-10,flag_y_pos-50,flagpole.x_pos+35,flag_y_pos-80,flagpole.x_pos-10,flag_y_pos-100)
    }
}
function checkFlagpole(){
   if(flagpole.isReached==false){
        var d=dist(char.x_pos,floorPos_y,flagpole.x_pos,floorPos_y);
        if (d<20){
            flagpole.isReached=true;
            endAnimation++;
        }
   }
}

function drawLifeTokens(){
    fill(0);
    for ( var i = 0 ; i<lives;i++){
        drawGameCharIsStandingFront(40*i +900, 20,0.175);

    }
}

function checkPlayerDie(){
    if(char.y_pos - 100>height){
        if(lives>0){
            startGame();
        }
        
        if(lives == 0)
        {
            gameOver = true;
            drawGameOver();

        }
    }
}


function drawGameOver(){

    loseSound.play();
    fill(100,155,255,100);  
    rect(0,0, width * 2, height);
    drawNinjaSad(width/3-50,height/2-50,2);
    fill(0);
    textSize(50);
    text("Game Over",width/2-100,height/2-100);
    
    text("You lose!",width/2 - 100,height/2);
    textSize(25);
    textStyle(ITALIC);
    
    text("Press 'Enter' to restart",width/2-150,height/2 + 100);
    }
    
    
function drawGameWin(){
    if(!winningSoundisPlaying){
        winSound.play();
        winningSoundisPlaying=true;
    }
    if(endAnimation>=70){
    gameWin=true;
    fill(100,155,255,100);
    rect(0,0, width, height);
    
    drawNinjaConrgats(width/3-50,height/2-50,2);
    fill(0);
    textSize(50);
    text("Congratulations!",width/2-100,height/2-100);
    
    text("You Win!",width/2-100,height/2);
        
    textSize(25);
    textStyle(ITALIC);
    
    text("Press 'Enter' to restart",width/2-200,height/2 + 200);
    }
}




function keyPressed()
{
    // if statements to control the animation of the character when
    // keys are pressed.


    //open up the console to see how these work
//    console.log("keyPressed: " + key);
//    console.log("keyPressed: " + keyCode);
    if(gameOver||gameWin){
        if(keyCode==13){
            startGame();
        }
    }
    if(keyCode == 37){
        isLeft=true;
    }
    else if(keyCode == 39){
        isRight=true;
    }
    else if(keyCode == 38){
        //check if game char is on the ground
        if(char.y_pos+53>=floorPos_y || onPlatform){
            char.y_pos-=100;
            jumpSound.play();
        }
    }
}

function keyReleased()
{
    // if statements to control the animation of the character when
    // keys are released.

   // console.log("keyReleased: " + key);
    //console.log("keyReleased: " + keyCode);

    if(keyCode == 37){
        isLeft=false;
    }else if(keyCode == 39){
        isRight=false;
    }
}

function drawBuilding(t_buildings)
{
    stroke(0);
    //bottom building
    fill(220,220,220);
    rect(-(t_buildings.x+80),t_buildings.y,350,100);
    fill(169,169,169);
    quad(-(t_buildings.x+80),t_buildings.y,-(t_buildings.x+60),t_buildings.y-25,-t_buildings.x+280,t_buildings.y-25,-t_buildings.x+270,t_buildings.y);
    //middle building
    fill(0,206,209);
    rect(-(t_buildings.x+75),t_buildings.y-60,350,50);
    quad(-(t_buildings.x+55),t_buildings.y-60,-(t_buildings.x+40),t_buildings.y-75,-t_buildings.x+260,t_buildings.y-75,-t_buildings.x+255,t_buildings.y-60);

    //top building
    fill(200,200,200);
    rect(-(t_buildings.x+80),t_buildings.y-110,350,50);
    fill(169,169,169);
    quad(-(t_buildings.x+80),t_buildings.y-110,-(t_buildings.x+60),t_buildings.y-120,-(t_buildings.x-100),t_buildings.y-120,-(t_buildings.x-85),t_buildings.y-110)

    quad(-(t_buildings.x-85),t_buildings.y-110,-(t_buildings.x-100),t_buildings.y-120,-t_buildings.x+280,t_buildings.y-120,-t_buildings.x+270,t_buildings.y-110);
    quad(-t_buildings.x+270,t_buildings.y-110,-t_buildings.x+280,t_buildings.y-120,-t_buildings.x+280,t_buildings.y+56,-t_buildings.x+270,t_buildings.y+56);
    line(-10,410,-10,460);
    //banner
    fill('red');
    rect(-100,410,50,200);
    fill('yellow');
    textSize(25);
    text('S ' , -80,440);
    text('T ' , -80,470);
    text('A ' , -80,500);
    text('R ' , -82,530);
    text('T ' , -80,560);
   
    
    }
function drawWindow(){

    for (var i = 0 ; i < cat.length; i ++){
    if(windowOn==false){
        fill('yellow')
        rect(cat[i].x-20,cat[i].y-12,30,30);
        noStroke(); 
        drawCat(cat[i]);
        }else{
            fill(255);
            rect(cat[i].x-20,cat[i].y-12,30,30);  
        }
    }
    //to make the windows appear on and off
    if(frameCount/100 == parseInt(frameCount/100))
    {
      windowOn = !windowOn;
    }
}
function drawWindow2(){
    for ( var i = 0 ; i < flower.length ; i ++){
        if(window2On==false){
        fill(152,251,152)
        rect(flower[i].x-20,flower[i].y-90,60,200);
        
        drawFlower(flower[i]);
        }else{
            fill(123,104,238);
            rect(flower[i].x-20,flower[i].y-90,60,200);  
        }
    }
    if(frameCount/200 == parseInt(frameCount/200))
      {
       window2On=!window2On;
       }


}



function drawEndParticles(){
   
    if(flagpole.isReached==true)
    {
        endEmitter2.endParticlesCelebrate();

        endEmitter1.endParticlesCelebrate();

    }
    
}

function drawBackgroundBuilding(){
    for ( var i =0 ; i < background_buildings.length; i ++){
    stroke(0);
        strokeWeight(1);
    //bottom building
    fill(225);
    rect(-(background_buildings[i].x+80),background_buildings[i].y,350,100);
    fill(169,169,169);
    quad(-(background_buildings[i].x+80),background_buildings[i].y,-(background_buildings[i].x+60),background_buildings[i].y-25,-background_buildings[i].x+280,background_buildings[i].y-25,-background_buildings[i].x+270,background_buildings[i].y);
    //middle building
    fill(0,206,209,100);
    rect(-(background_buildings[i].x+75),background_buildings[i].y-60,350,50);
    quad(-(background_buildings[i].x+55),background_buildings[i].y-60,-(background_buildings[i].x+40),background_buildings[i].y-75,-background_buildings[i].x+260,background_buildings[i].y-75,-background_buildings[i].x+255,background_buildings[i].y-60);
    //top building
    fill(200,200,200);
    rect(-(background_buildings[i].x+80),background_buildings[i].y-110,350,50);
    fill(169,169,169,100);
    quad(-(background_buildings[i].x+80),background_buildings[i].y-110,-(background_buildings[i].x+60),background_buildings[i].y-120,-(background_buildings[i].x-100),background_buildings[i].y-120,-(background_buildings[i].x-85),background_buildings[i].y-110)
    quad(-(background_buildings[i].x-85),background_buildings[i].y-110,-(background_buildings[i].x-100),background_buildings[i].y-120,-background_buildings[i].x+280,background_buildings[i].y-120,-background_buildings[i].x+270,background_buildings[i].y-110);
    quad(-background_buildings[i].x+270,background_buildings[i].y-110,-background_buildings[i].x+280,background_buildings[i].y-120,-background_buildings[i].x+280,background_buildings[i].y-70,-background_buildings[i].x+270,background_buildings[i].y-60);
    quad(-background_buildings[i].x+270,background_buildings[i].y-110,-background_buildings[i].x+280,background_buildings[i].y-120,-background_buildings[i].x+280,background_buildings[i].y+100,-background_buildings[i].x+270,background_buildings[i].y+100);
    fill('gold')
    textSize(25);
    text('Welcome to Ninja Dash',-240,180)
    text('Use arrow keys to move',200,180)
    }
}

function drawPlatforms(){
    //bottom building
    fill(220,220,220);
    rect(-(platforms.x+80),platforms.y,350,100);
    fill(169,169,169);
    quad(-(platforms.x+80),platforms.y,-(platforms.x+60),platforms.y-25,-platforms.x+280,platforms.y-25,-platforms.x+270,platforms.y);
    //middle building
    fill(0,206,209);
    rect(-(platforms.x+75),platforms.y-60,350,50);
    quad(-(platforms.x+55),platforms.y-60,-(platforms.x+40),platforms.y-75,-platforms.x+260,platforms.y-75,-platforms.x+255,platforms.y-60);
    //top building
    fill(200,200,200);
    rect(-(platforms.x+80),platforms.y-110,350,50);
    fill(169,169,169);
    quad(-(platforms.x+80),platforms.y-110,-(platforms.x+60),platforms.y-120,-(platforms.x-100),platforms.y-120,-(platforms.x-85),platforms.y-110)
    quad(-(platforms.x-85),platforms.y-110,-(platforms.x-100),platforms.y-120,-platforms.x+280,platforms.y-120,-platforms.x+270,platforms.y-110);
    quad(-platforms.x+270,platforms.y-110,-platforms.x+280,platforms.y-120,-platforms.x+280,platforms.y+56,-platforms.x+270,platforms.y+56);
    line(-10,410,-10,460);
    fill(224,255,255,100);
    quad(-(platforms.x+80),platforms.y-160,-(platforms.x+60),platforms.y-170,-platforms.x+280,platforms.y-170,-platforms.x+270,platforms.y-160);
    fill(220,220,220);
    quad(-platforms.x+270,platforms.y-160,-platforms.x+280,platforms.y-170,-platforms.x+280,platforms.y+56,-platforms.x+270,platforms.y+56);
    //translucent platform glass
    line(-platforms.x-60,platforms.y-160,-platforms.x-40,platforms.y-170);
    line(-platforms.x-30,platforms.y-160,-platforms.x-10,platforms.y-170);
    line(-platforms.x,platforms.y-160,-platforms.x+20,platforms.y-170);
    line(-platforms.x+30,platforms.y-160,-platforms.x+50,platforms.y-170);
    line(-platforms.x+60,platforms.y-160,-platforms.x+80,platforms.y-170);
    line(-platforms.x+90,platforms.y-160,-platforms.x+110,platforms.y-170);
    line(-platforms.x+120,platforms.y-160,-platforms.x+140,platforms.y-170);
    line(-platforms.x+150,platforms.y-160,-platforms.x+170,platforms.y-170);
    line(-platforms.x+180,platforms.y-160,-platforms.x+200,platforms.y-170);
    line(-platforms.x+210,platforms.y-160,-platforms.x+230,platforms.y-170);
    line(-platforms.x+240,platforms.y-160,-platforms.x+260,platforms.y-170);
}


//platforms = {x:-680,y:520};
function checkContact()
{
    if(gameCharInWorldx > ((platforms.x+65)*(-1)) && gameCharInWorldx < ((platforms.x-280)*(-1)))
    {
        isContact = true;
    }

    else
    {
        isContact = false;
        onPlatform = false;
    }


}



function drawBillboard(){
    fill('yellow');
    stroke(0);  
    rect(200,350,200,50);
    fill(255,105,180);
    textSize(25);
    text("Platform next",225,380)
    rect(-595,350,300,50); 
    fill('yellow');
    textSize(25);
    text("This is the wrong way!",-580,380)
    fill(255,99,71);
    rect(1100,350,200,50);
    fill(255,218,185);
    textSize(25);
    textStyle(ITALIC);
    text("Almost there!",1125,380)
}


function TOKEN(x,y) 
{
    this.x = x;
    this.y = y;
    this.findpointsA = [createVector(0,- 100 * ind),createVector(100 * ind,0),createVector(0, 100 * ind),createVector(-100 * ind, 0)];
    this.findpointsB = [createVector(25 * ind,- 25 * ind),createVector(25 * ind,25 * ind),createVector(-25 * ind, 25 * ind),createVector(-25 * ind, -25 * ind)];
    
    this.draw = function()
    {
        noStroke();
        
        push();
        translate(this.x, this.y);
        
        beginShape();
        for(var i = 0; i< this.findpointsA.length; i++)
        {
            fill(map(this.findpointsA[i].x,-100*ind, 100*ind,0,255),0,map(this.findpointsA[i].y,-100*ind, 100*ind,0,255))
            vertex(this.findpointsA[i].x, this.findpointsA[i].y);
            vertex(this.findpointsB[i].x, this.findpointsB[i].y);
            
        }
        endShape(CLOSE);
        noFill();
        stroke(255);
        strokeWeight(2);
        ellipse(0,0,5,5);
        pop();
        
    }
    
    this.update = function()
    {
        for(var i = 0; i< this.findpointsA.length; i++)
        {
            this.findpointsA[i].rotate(5 * (180/180));
            this.findpointsB[i].rotate(5 * (180/180));
        }
    }
    
}

function checkIfEnemyInContact(){
    for ( var i =0 ; i < enemy.length ; i++)
    {
        var d= dist(char.x_pos,char.y_pos,enemy[i].x,enemy[i].y-60)
        if(d<40){
            if(lives>0){
            lives--;
            startGame();
            }
                if(lives == 0)
            {
                gameOver = true;
                drawGameOver();
                
            }
        }
            
        }
 }
