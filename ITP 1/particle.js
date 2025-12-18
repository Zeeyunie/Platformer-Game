function Particle(pos,velocity,size){
    
    this.pos = pos;
    this.velocity = velocity;
    this.size = size;
    this.age = 0; //use to track the lifetime
    
    this.drawParticle = function(){
        
        var r= map (this.pos.y,floorPos_y,floorPos_y-30,50,200);
        var g= map (this.pos.y,floorPos_y,floorPos_y-30,18,215);
        var b= map (this.pos.y,floorPos_y,floorPos_y-30,0,95);
        fill(r,g,b);
        rect(this.pos.x,this.pos.y,this.size, this.size);
    }
    
    this.updateParticle = function(){
        this.pos = this.pos.add(this.velocity);
        this.age++;
    }
    
}

function Emitter(xPos,yPos,xSpeed,ySpeed,size,colour){
    
    this.pos = createVector(xPos,yPos);
    this.velocity = createVector(xSpeed,ySpeed);
    this.size = size;
    this.particles = [];//to store many particles
    
    this.startParticles = 0;
    this.lifetime = 0;
    
    this.startEmitter = function(startParticles,lifetime){
        this.startParticles = startParticles;
        this.lifetime = lifetime;
        //start emmitter with inital particles
        for(var i=0;i<this.startParticles;i++){
            var p = this.createNewParticle();
            this.particles.push(p);
        }
    }
    
    
    this.createNewParticle = function(){
        var xPos = random(this.pos.x-3,this.pos.x+3);
        var yPos = random(this.pos.y-30,this.pos.y+10);

        var pos = createVector(xPos,yPos);
            
        var xVel = random(this.velocity.x-1,this.velocity.x+2);
        var yVel = random(this.velocity.y,this.velocity.y-8);
        var velocity = createVector(xVel,yVel);
            
        var p = new Particle(pos,velocity,this.size);
        return p;
    }
    
    this.drawAndUpdateParticles = function(){
        var deadParticleCount=0;
        //var a = map (this.y,floorPos_y,200,this.lifetime/4,this.lifetime/5)
        for(var i=this.particles.length-1;i>=0;i--){
            this.particles[i].drawParticle();
            this.particles[i].updateParticle();
            //this.lifetime for endless
            if(this.particles[i].age > random(0,this.lifetime)){
                this.particles.splice(i,1); //remove the particle
                deadParticleCount++;
            }
        }
        
        for(var i=0;i<deadParticleCount;i++){
            var p = this.createNewParticle();
            this.particles.push(p);
        }
    }
    
    this.endParticlesCelebrate=function()
    {
         for(var i =0; i< this.particles.length; i++)
        {
            var r= map (this.particles[i].pos.y,floorPos_y,floorPos_y-30,50,200);
            var g= map (this.particles[i].pos.y,floorPos_y,floorPos_y-30,18,215);
            var b= map (this.particles[i].pos.y,floorPos_y,floorPos_y-30,0,95);
            fill(r,g,b);
            rect(this.particles[i].pos.x,this.particles[i].pos.y,10,10);
            this.particles[i].pos.x += this.particles[i].velocity.x;
            this.particles[i].pos.y += this.particles[i].velocity.y;
        }
    }
    
}
