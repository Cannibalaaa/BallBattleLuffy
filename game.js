// Game constants
const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 360; // Reduced by 25% (480 * 0.75)
const GRAVITY = 0; // Removed gravity
const FRICTION = 1.0; // No friction - balls keep moving forever

// Game state
let balls = [];
let arrows = [];
let blindingDarts = [];
let isPaused = false;
let lastTime = 0;
let frameCount = 0;
let fps = 0;

// Load images
const arrowCharacterImage = new Image();
arrowCharacterImage.src = 'arrow(character).png'; // Add .png extension
arrowCharacterImage.onerror = () => console.log('Failed to load arrow character image');
arrowCharacterImage.onload = () => console.log('Arrow character image loaded successfully');

const arrowProjectileImage = new Image();
arrowProjectileImage.src = 'arrow.png'; // Add .png extension
arrowProjectileImage.onerror = () => console.log('Failed to load arrow projectile image');
arrowProjectileImage.onload = () => console.log('Arrow projectile image loaded successfully');

const luffyImage = new Image();
luffyImage.src = 'luffy.png';
luffyImage.onerror = () => console.log('Failed to load Luffy image');
luffyImage.onload = () => console.log('Luffy image loaded successfully');

const narutoImage = new Image();
narutoImage.src = 'Naruto.png';
narutoImage.onerror = () => console.log('Failed to load Naruto image');
narutoImage.onload = () => console.log('Naruto image loaded successfully');

const rasenganImage = new Image();
rasenganImage.src = 'rasengan.png';
rasenganImage.onerror = () => console.log('Failed to load Rasengan image');
rasenganImage.onload = () => console.log('Rasengan image loaded successfully');

const yasuoImage = new Image();
yasuoImage.src = 'yasuo.png';
yasuoImage.onerror = () => console.log('Failed to load Yasuo image');
yasuoImage.onload = () => console.log('Yasuo image loaded successfully');

const blitzcrankImage = new Image();
blitzcrankImage.src = 'blitzcrank.png';
blitzcrankImage.onerror = () => console.log('Failed to load Blitzcrank image');
blitzcrankImage.onload = () => console.log('Blitzcrank image loaded successfully');

const hookImage = new Image();
hookImage.src = 'rocket_grab.png';
hookImage.onerror = () => console.log('Failed to load Rocket Grab image');
hookImage.onload = () => console.log('Rocket Grab image loaded successfully');

const staticFieldImage = new Image();
staticFieldImage.src = 'static_field.png';
staticFieldImage.onerror = () => console.log('Failed to load Static Field image');
staticFieldImage.onload = () => console.log('Static Field image loaded successfully');

// Load Blitzcrank Ultimate Animation Frames
const blitzcrankUltimateFrames = [];
for (let i = 1; i <= 15; i++) {
    const img = new Image();
    const frameNum = i < 10 ? '0' + i : i;
    img.src = `assets/blitzcrank_ultimate/blitzcrank_ultimate_${frameNum}.png`;
    blitzcrankUltimateFrames.push(img);
}

const tornadoImage = new Image();
tornadoImage.src = 'tornado.png';
tornadoImage.onerror = () => console.log('Failed to load Tornado image');
tornadoImage.onload = () => console.log('Tornado image loaded successfully');

const zoroImage = new Image();
zoroImage.src = 'zoro.png';
zoroImage.onerror = () => console.log('Failed to load Zoro image');
zoroImage.onload = () => console.log('Zoro image loaded successfully');

const legolasImage = new Image();
legolasImage.src = 'legolas.png';
legolasImage.onerror = () => console.log('Failed to load Legolas image');
legolasImage.onload = () => console.log('Legolas image loaded successfully');

const legolasArrowImage = new Image();
legolasArrowImage.src = 'legolas_arrow.png';
legolasArrowImage.onerror = () => console.log('Failed to load Legolas arrow image');
legolasArrowImage.onload = () => console.log('Legolas arrow image loaded successfully');

const axeImage = new Image();
axeImage.src = 'axe.png';
axeImage.onerror = () => console.log('Failed to load Axe image');
axeImage.onload = () => console.log('Axe image loaded successfully');

const teemoImage = new Image();
teemoImage.src = 'teemo.png';
teemoImage.onerror = () => console.log('Failed to load Teemo image');
teemoImage.onload = () => console.log('Teemo image loaded successfully');


const flyingSlashImage = new Image();
flyingSlashImage.src = 'flying_slash.png';
flyingSlashImage.onerror = () => console.log('Failed to load Flying Slash image');
flyingSlashImage.onload = () => console.log('Flying Slash image loaded successfully');

// Load sound effects
const sounds = {
    // Legolas sounds
    arrow_shoot: [
        new Audio('sounds/arrow_shoot_1.mp3'),
        new Audio('sounds/arrow_shoot_2.mp3'),
        new Audio('sounds/arrow_shoot_3.mp3')
    ],
    arrow_hit: [
        new Audio('sounds/arrow_hit_1.mp3'),
        new Audio('sounds/arrow_hit_2.mp3'),
        new Audio('sounds/arrow_hit_3.mp3')
    ],
    legolas_mirkwood_stance: new Audio('sounds/legolas_mirkwood_stance.mp3'),

    // Blitzcrank sounds
    blitzcrank_rocket_grab: new Audio('sounds/blitzcrank_rocket_grab.mp3'),
    blitzcrank_rocket_grab_hit: new Audio('sounds/blitzcrank_rocket_grab_hit.mp3'),
    blitzcrank_static_field: new Audio('sounds/blitzcrank_static_field.mp3'),

    // Luffy sounds
    luffy_rubber_stretch: new Audio('sounds/luffy_rubber_stretch.mp3'),
    luffy_rubber_stretch_hit: new Audio('sounds/luffy_rubber_stretch_hit.mp3'),

    // Naruto sounds (real Naruto only)
    naruto_rasengan: new Audio('sounds/naruto_rasengan.mp3'),
    naruto_shadow_clone: new Audio('sounds/naruto_shadow_clone.mp3'),

    // Yasuo sounds
    yasuo_steel_tempest: new Audio('sounds/yasuo_steel_tempest.mp3'),
    yasuo_ultimate: new Audio('sounds/yasuo_ultimate.mp3'),

    // Zoro sounds
    zoro_flying_slash: new Audio('sounds/zoro_flying_slash.mp3'),
    zoro_santoryu_mode: new Audio('sounds/zoro_santoryu_mode.mp3'),
    zoro_teleport_slash: new Audio('sounds/zoro_teleport_slash.mp3')
};

// Helper function to play random sound from array
function playRandomSound(soundArray) {
    if (!soundArray || soundArray.length === 0) return;
    const randomIndex = Math.floor(Math.random() * soundArray.length);
    const sound = soundArray[randomIndex].cloneNode();
    sound.play().catch(e => console.log('Sound play failed:', e));
}

// Helper function to play sound
function playSound(sound) {
    if (sound) {
        const clonedSound = sound.cloneNode();
        clonedSound.play().catch(e => console.log('Sound play failed:', e));
    }
}


// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Ball types with different colors and same size
const BALL_TYPES = {
    RED: {
        name: 'Arrow',
        color: '#ff0000',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 1,
        health: 100,
        ability: 'shoot'
    },
    BLUE: {
        name: 'Luffy',
        color: '#0066ff',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 1,
        health: 100,
        ability: 'stretch'
    },
    ORANGE: {
        name: 'Naruto',
        color: '#ff6600',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 1,
        health: 100,
        ability: 'shadow_clone'
    },
    PURPLE: {
        name: 'Yasuo',
        color: '#800080',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 1,
        health: 100,
        ability: 'wind_technique'
    },
    CYAN: {
        name: 'Blitzcrank',
        color: '#00ccff',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 1,
        health: 100,
        ability: 'hook_lightning'
    },
    GREEN: {
        name: 'Zoro',
        color: '#228b22',
        size: 24, // Increased by 20% (20 -> 24)
        speed: 8,
        power: 2, // Higher base power for three-sword style
        health: 120, // Slightly more HP as a swordsman
        ability: 'three_sword_style'
    },
    ELVEN_ARCHER: {
        name: 'Legolas',
        color: '#4169e1',
        size: 22, // Increased by ~20% (18 -> 22)
        speed: 12, // Higher speed for elven grace
        power: 1,
        health: 90, // Lower HP but higher evasion
        ability: 'elven_archery'
    },
    AXE: {
        name: 'Axe',
        color: '#8b0000',
        size: 26, // Increased by ~20% (22 -> 26)
        speed: 8, // Standard speed
        power: 3, // High power for brutal combat
        health: 120, // High HP for frontline fighter
        ability: 'axe_warrior'
    },
    TEEMO: {
        name: 'Teemo',
        color: '#90EE90',
        size: 22, // Increased by ~20% (18 -> 22)
        speed: 12, // High speed for mobility
        power: 1,
        health: 90, // Lower HP but high evasion
        ability: 'swift_scout'
    }
};

// Arrow class
class Arrow {
    constructor(x, y, direction) {
        this.x = x;
        this.y = y;
        this.size = 25; // Increased from 15 to 25
        this.speed = 8;

        // Set velocity based on direction angle
        this.vx = Math.cos(direction) * this.speed;
        this.vy = Math.sin(direction) * this.speed;

        this.life = 300; // Arrow disappears after 5 seconds (60fps * 5) - much longer life
    }

    update(timeScale = 1.0) {
        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;
        this.life -= timeScale;
    }

    draw() {
        if (arrowProjectileImage.complete) {
            // Calculate rotation angle based on velocity direction
            const angle = Math.atan2(this.vy, this.vx);

            // Save context, rotate, draw image, then restore
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(angle);
            ctx.drawImage(arrowProjectileImage, -this.size, -this.size, this.size * 2, this.size * 2);
            ctx.restore();
        } else {
            // Fallback to yellow circle if image not loaded
            ctx.fillStyle = '#ffff00';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw arrow tip
            ctx.strokeStyle = '#ffff00';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.vx * 2, this.y + this.vy * 2);
            ctx.stroke();
        }
    }
}

// Tornado class for Yasuo's Steel Tempest
class Tornado {
    constructor(x, y, targetX, targetY) {
        this.x = x;
        this.y = y;
        this.size = 20;
        this.speed = 20; // Set to 20 for faster movement
        this.damage = 10;
        this.life = 300; // 5 seconds duration
        this.stunDuration = 2000; // 2 seconds stun for enhanced lift effect
        this.hitEnemies = []; // Track which enemies this tornado has already hit

        // Calculate direction to target
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.vx = (dx / distance) * this.speed;
            this.vy = (dy / distance) * this.speed;
        } else {
            this.vx = 0;
            this.vy = 0;
        }
    }

    update(timeScale = 1.0) {
        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;
        this.life -= timeScale;
    }

    draw() {
        if (tornadoImage.complete && tornadoImage.naturalWidth > 0) {
            // Draw tornado using image
            const imageSize = this.size * 2;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(Date.now() * 0.01); // Spinning effect
            ctx.drawImage(tornadoImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
            ctx.restore();
        } else {
            // Fallback to geometric tornado
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(Date.now() * 0.01); // Spinning effect

            // Draw tornado core
            ctx.fillStyle = '#00ffff';
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw wind swirls
            ctx.strokeStyle = '#0088ff';
            ctx.lineWidth = 3;
            for (let i = 1; i <= 3; i++) {
                ctx.beginPath();
                ctx.arc(0, 0, this.size * (0.3 + i * 0.2), 0, Math.PI * 2);
                ctx.stroke();
            }

            ctx.restore();
        }
    }
}

// Hook class for Blitzcrank's Rocket Grab ability
class Hook {
    constructor(x, y, targetX, targetY) {
        this.x = x;
        this.y = y;
        this.size = 12; // Increased hook size for better collision detection
        this.speed = 24;
        this.damage = 15;
        this.life = 180; // 3 seconds duration
        this.hasHit = false;
        this.hookedEnemy = null;
        this.blitzcrankX = x; // Store Blitzcrank's position
        this.blitzcrankY = y;

        // Calculate direction to target
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.vx = (dx / distance) * this.speed;
            this.vy = (dy / distance) * this.speed;
        } else {
            this.vx = 0;
            this.vy = 0;
        }
    }

    update(timeScale = 1.0) {
        if (!this.hasHit) {
            this.x += this.vx * timeScale;
            this.y += this.vy * timeScale;
        } else if (this.hookedEnemy) {
            // Pull enemy towards Blitzcrank's position
            const dx = this.hookedEnemy.x - this.blitzcrankX;
            const dy = this.hookedEnemy.y - this.blitzcrankY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > 0) {
                const pullSpeed = 60; // Increased pull speed for more noticeable effect
                this.hookedEnemy.x -= (dx / distance) * pullSpeed * timeScale;
                this.hookedEnemy.y -= (dy / distance) * pullSpeed * timeScale;

                // Also slow down the enemy's own movement while being pulled
                if (this.hookedEnemy.vx !== undefined && this.hookedEnemy.vy !== undefined) {
                    this.hookedEnemy.vx *= 0.7; // Reduce enemy's own velocity more
                    this.hookedEnemy.vy *= 0.7;
                }

                // Debug logging
                console.log('Pulling enemy towards Blitzcrank:', this.hookedEnemy.type.name, 'Distance:', distance.toFixed(2));
            }
        }
        this.life -= timeScale;
    }

    draw() {
        if (!this.hasHit) {
            // Draw simple hook projectile as cyan circle
            ctx.fillStyle = '#00ccff';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw hook chain
            ctx.strokeStyle = '#00ccff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x - this.vx * 3, this.y - this.vy * 3);
            ctx.stroke();
        } else if (this.hookedEnemy) {
            // Draw hook chain from Blitzcrank to enemy
            ctx.strokeStyle = '#00ccff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.blitzcrankX, this.blitzcrankY);
            ctx.lineTo(this.hookedEnemy.x, this.hookedEnemy.y);
            ctx.stroke();

            // Debug: Draw a red circle around the hook to show it's active
            ctx.strokeStyle = 'red';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
}

// Static Field class for Blitzcrank's ultimate ability
class StaticField {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 80;
        this.damage = 25;
        this.life = 60; // 1 second duration (at 60fps)
        this.hitEnemies = [];

        // Animation properties
        this.currentFrame = 0;
        this.frameTimer = 0;
        this.totalFrames = 15;
        this.frameDelay = 4; // 60 ticks / 15 frames = 4 ticks per frame
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;

        // Update animation frame
        this.frameTimer += timeScale;
        if (this.frameTimer >= this.frameDelay) {
            this.frameTimer = 0;
            if (this.currentFrame < this.totalFrames - 1) {
                this.currentFrame++;
            }
        }
    }

    draw() {
        // Draw animated static field
        const currentImage = blitzcrankUltimateFrames[this.currentFrame];

        if (currentImage && currentImage.complete && currentImage.naturalWidth > 0) {
            const imageSize = this.size * 2.5; // Slightly larger for the animation effect

            ctx.save();
            ctx.translate(this.x, this.y);
            // Optional: Rotate slightly for more dynamism, or keep static rotation
            // ctx.rotate(Math.random() * 0.1 - 0.05); 
            ctx.drawImage(currentImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
            ctx.restore();
        } else if (staticFieldImage.complete && staticFieldImage.naturalWidth > 0) {
            // Fallback to static image
            const imageSize = this.size * 2;
            ctx.drawImage(staticFieldImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);
        } else {
            // Fallback to lightning field if image not loaded
            ctx.strokeStyle = '#00ccff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.stroke();

            // Draw lightning bolts
            for (let i = 0; i < 8; i++) {
                const angle = (i / 8) * Math.PI * 2;
                const startX = this.x + Math.cos(angle) * (this.size - 10);
                const startY = this.y + Math.sin(angle) * (this.size - 10);
                const endX = this.x + Math.cos(angle) * (this.size + 10);
                const endY = this.y + Math.sin(angle) * (this.size + 10);

                ctx.strokeStyle = '#ffff00';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(endX, endY);
                ctx.stroke();
            }
        }
    }
}

// Rasengan class
class Rasengan {
    constructor(x, y, targetX, targetY, owner) {
        this.owner = owner;
        this.x = x;
        this.y = y;
        this.size = 15;
        this.speed = 16;
        this.damage = 5;
        this.life = 200;

        // Calculate direction to target
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.vx = (dx / distance) * this.speed;
            this.vy = (dy / distance) * this.speed;
        } else {
            this.vx = 0;
            this.vy = 0;
        }
    }

    update(timeScale = 1.0) {
        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;
        this.life -= timeScale;
    }

    draw() {
        // Draw Rasengan with spinning effect
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(Date.now() * 0.01); // Spinning effect

        if (rasenganImage.complete && rasenganImage.naturalWidth > 0) {
            // Draw Rasengan using image
            const imageSize = this.size * 2; // Make image 2x the size for better visibility
            ctx.drawImage(rasenganImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
        } else {
            // Fallback to geometric Rasengan if image not loaded
            // Draw Rasengan core
            ctx.fillStyle = '#00ffff'; // Cyan core
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw spinning chakra rings
            ctx.strokeStyle = '#0088ff';
            ctx.lineWidth = 3;
            for (let i = 1; i <= 3; i++) {
                ctx.beginPath();
                ctx.arc(0, 0, this.size * (0.3 + i * 0.2), 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        ctx.restore();
    }
}

// Flying Slash class - Zoro's ranged sword energy attack
class FlyingSlash {
    constructor(x, y, direction, damage = 8) {
        this.x = x;
        this.y = y;
        this.size = 12;
        this.speed = 24;
        this.damage = damage;
        this.life = 250; // Longer range than most projectiles
        this.rotation = direction; // Direction the slash is traveling

        // Calculate velocity based on direction
        this.vx = Math.cos(direction) * this.speed;
        this.vy = Math.sin(direction) * this.speed;

        // Enhanced slash properties
        this.slashIntensity = 1.0; // Controls slash brightness
        this.particleTimer = 0; // For particle effects
        this.slashTrail = []; // Store previous positions for trail effect
    }

    update(timeScale = 1.0) {
        // Store current position for trail effect
        this.slashTrail.push({ x: this.x, y: this.y, life: 10 });

        // Limit trail length
        if (this.slashTrail.length > 8) {
            this.slashTrail.shift();
        }

        // Update trail life
        this.slashTrail.forEach(pos => pos.life -= timeScale);

        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;
        this.life -= timeScale;
        this.particleTimer += timeScale;

        // Dynamic slash intensity (pulsing effect)
        this.slashIntensity = 0.8 + 0.2 * Math.sin(this.particleTimer * 0.2);

        // Bounce off walls like a proper sword energy
        if (this.x <= this.size || this.x >= CANVAS_WIDTH - this.size) {
            this.vx = -this.vx;
            this.x = Math.max(this.size, Math.min(CANVAS_WIDTH - this.size, this.x));
        }
        if (this.y <= this.size || this.y >= CANVAS_HEIGHT - this.size) {
            this.vy = -this.vy;
            this.y = Math.max(this.size, Math.min(CANVAS_HEIGHT - this.size, this.y));
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        if (flyingSlashImage.complete && flyingSlashImage.naturalWidth > 0) {
            // Draw Flying Slash using image with enhanced effects
            const imageSize = this.size * 4; // Increased from 3 to 4 for longer slash

            // Draw trail effect first
            this.slashTrail.forEach((pos, index) => {
                if (pos.life > 0) {
                    const alpha = (pos.life / 10) * 0.4 * this.slashIntensity;
                    ctx.globalAlpha = alpha;
                    ctx.drawImage(flyingSlashImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
                }
            });
            ctx.globalAlpha = 1.0;

            // Draw main image with intensity effect
            ctx.globalAlpha = this.slashIntensity;
            ctx.drawImage(flyingSlashImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
            ctx.globalAlpha = 1.0;

            // Add slash aura around the image
            ctx.strokeStyle = `rgba(0, 255, 0, ${0.2 * this.slashIntensity})`; // Reduced from 0.3 to 0.2 for subtler aura
            ctx.lineWidth = 1; // Reduced from 2 to 1 for thinner aura
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 6; // Reduced from 10 to 6 for subtler effect
            ctx.beginPath();
            ctx.arc(0, 0, imageSize * 0.7, 0, Math.PI * 2); // Increased from 0.6 to 0.7 to match longer slash
            ctx.stroke();
            ctx.shadowBlur = 0;
        } else {
            // Enhanced geometric sword slash that looks more like an actual slash
            const slashLength = this.size * 4.0; // Increased from 2.5 to 4.0 for longer slash
            const slashWidth = this.size * 0.4; // Decreased from 0.8 to 0.4 for thinner slash

            // Draw trail effect first
            this.slashTrail.forEach((pos, index) => {
                if (pos.life > 0) {
                    const alpha = (pos.life / 10) * 0.3 * this.slashIntensity;
                    ctx.strokeStyle = `rgba(0, 255, 0, ${alpha})`;
                    ctx.lineWidth = 1; // Reduced from 2 to 1 for thinner trail
                    ctx.shadowColor = '#00ff00';
                    ctx.shadowBlur = 3; // Reduced from 5 to 3 for subtler trail

                    // Draw trail slash
                    ctx.beginPath();
                    ctx.moveTo(-slashLength * 0.6, -slashWidth * 0.3);
                    ctx.quadraticCurveTo(0, -slashWidth * 0.6, slashLength * 0.6, -slashWidth * 0.3);
                    ctx.stroke();
                }
            });

            // Draw the main slash arc (curved sword motion)
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3; // Reduced from 6 to 3 for thinner arc
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 10; // Reduced from 15 to 10 for subtler effect
            ctx.lineCap = 'round';

            // Create a curved slash path
            ctx.beginPath();
            ctx.arc(0, 0, slashLength * 0.3, -Math.PI * 0.3, Math.PI * 0.3);
            ctx.stroke();

            // Draw the main slash line with energy effect
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2; // Reduced from 4 to 2 for thinner main slash
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 8; // Reduced from 12 to 8 for subtler effect

            // Main slash line (curved)
            ctx.beginPath();
            ctx.moveTo(-slashLength * 0.8, -slashWidth * 0.5);
            ctx.quadraticCurveTo(0, -slashWidth, slashLength * 0.8, -slashWidth * 0.5);
            ctx.stroke();

            // Secondary slash line (crossing)
            ctx.beginPath();
            ctx.moveTo(-slashLength * 0.6, slashWidth * 0.3);
            ctx.quadraticCurveTo(0, slashWidth * 0.8, slashLength * 0.6, slashWidth * 0.3);
            ctx.stroke();

            // Draw energy particles along the slash
            for (let i = 0; i < 8; i++) {
                const progress = i / 7;
                const angle = -Math.PI * 0.3 + progress * Math.PI * 0.6;
                const radius = slashLength * 0.3;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                const alpha = (0.7 - progress * 0.3) * this.slashIntensity;
                ctx.fillStyle = `rgba(0, 255, 0, ${alpha})`;
                ctx.beginPath();
                ctx.arc(x, y, 2 + progress * 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Draw sword energy trails
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 1; // Reduced from 2 to 1 for thinner trails
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 5; // Reduced from 8 to 5 for subtler trails

            // Energy trail 1
            ctx.beginPath();
            ctx.moveTo(-slashLength * 0.4, -slashWidth * 0.2);
            ctx.lineTo(-slashLength * 0.8, -slashWidth * 0.6);
            ctx.stroke();

            // Energy trail 2
            ctx.beginPath();
            ctx.moveTo(slashLength * 0.4, slashWidth * 0.2);
            ctx.lineTo(slashLength * 0.8, slashWidth * 0.6);
            ctx.stroke();

            // Reset shadow
            ctx.shadowBlur = 0;

            // Add additional slash effects
            // Draw impact particles
            if (this.particleTimer % 3 === 0) {
                for (let i = 0; i < 3; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * slashLength * 0.4;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;

                    ctx.fillStyle = `rgba(255, 255, 255, ${0.6 * this.slashIntensity})`;
                    ctx.beginPath();
                    ctx.arc(x, y, 1, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // Draw slash aura
            ctx.strokeStyle = `rgba(0, 255, 0, ${0.15 * this.slashIntensity})`; // Reduced from 0.2 to 0.15 for subtler aura
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(0, 0, slashLength * 0.6, 0, Math.PI * 2); // Increased from 0.5 to 0.6 to match longer slash
            ctx.stroke();
        }

        ctx.restore();
    }
}

// Elven Arrow class - Legolas's special arrows
class ElvenArrow {
    constructor(x, y, direction, damage = 5) {
        this.x = x;
        this.y = y;
        this.direction = direction;
        this.damage = damage;
        this.size = 20;
        this.speed = 16; // Faster than regular arrows
        this.life = 180; // 3 seconds at 60fps

        // Set velocity based on direction
        this.vx = Math.cos(direction) * this.speed;
        this.vy = Math.sin(direction) * this.speed;

        // Elven arrow properties
        this.trailParticles = [];
        this.glowIntensity = 1;
        this.rotation = direction;

        // Create trail particles
        for (let i = 0; i < 8; i++) {
            this.trailParticles.push({
                x: x - Math.cos(direction) * (i * 3),
                y: y - Math.sin(direction) * (i * 3),
                life: 15 - i * 2,
                maxLife: 15 - i * 2,
                size: 3 - i * 0.3
            });
        }
    }

    update(timeScale = 1.0) {
        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;
        this.life -= timeScale;

        // Update trail particles
        this.trailParticles.forEach((particle, index) => {
            particle.life -= timeScale;
            if (particle.life <= 0) {
                this.trailParticles.splice(index, 1);
            }
        });

        // Add new trail particles
        this.particleTimer = (this.particleTimer || 0) + timeScale;
        if (this.particleTimer >= 3) {
            this.particleTimer = 0;
            this.trailParticles.push({
                x: this.x - Math.cos(this.direction) * 3,
                y: this.y - Math.sin(this.direction) * 3,
                life: 15,
                maxLife: 15,
                size: 3
            });
        }

        // Update glow intensity
        this.glowIntensity = Math.sin(this.life * 0.1) * 0.3 + 0.7;
    }

    draw() {
        // Draw trail particles (outside of transform to avoid rotation issues)
        this.trailParticles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.6})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw arrow with image if available, otherwise fallback to geometric drawing
        if (legolasArrowImage.complete && legolasArrowImage.naturalWidth > 0) {
            // Use the arrow image with proper rotation
            ctx.save();
            ctx.translate(this.x, this.y);

            // Calculate rotation angle from Legolas to target
            // 0° = pointing up (enemy above Legolas)
            // 90° = pointing right (enemy to the right)
            // 180° = pointing down (enemy below Legolas)
            // -90° = pointing left (enemy to the left)
            const rotationAngle = this.rotation + Math.PI / 2; // Add 90 degrees (π/2 radians)

            // Rotate the arrow image
            ctx.rotate(rotationAngle);

            // Glow effect
            ctx.shadowColor = '#00ffff';
            ctx.shadowBlur = 15 * this.glowIntensity;

            // Draw the arrow image
            const imageSize = this.size * 4; // Make image 4x bigger than arrow size
            ctx.drawImage(legolasArrowImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);

            // Reset shadow
            ctx.shadowBlur = 0;
            ctx.restore();
        } else {
            // Fallback to geometric arrow drawing
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);

            // Draw elven arrow glow
            ctx.shadowColor = '#00ffff';
            ctx.shadowBlur = 15 * this.glowIntensity;

            // Main arrow body
            ctx.fillStyle = `rgba(0, 255, 255, ${this.glowIntensity})`;
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Arrow tip
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(this.size, 0);
            ctx.lineTo(this.size - 8, -4);
            ctx.lineTo(this.size - 8, 4);
            ctx.closePath();
            ctx.fill();

            // Arrow shaft
            ctx.strokeStyle = '#00ffff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-this.size, 0);
            ctx.lineTo(this.size - 8, 0);
            ctx.stroke();

            // Reset shadow
            ctx.shadowBlur = 0;
            ctx.restore();
        }
    }
}

// Yasuo's Ultimate Slash class
class YasuoUltimateSlash {
    constructor(x, y, targetX, targetY, damage = 2.5) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.damage = damage;
        this.life = 30; // Short duration for each slash
        this.slashWidth = 40;
        this.slashHeight = 60;
        this.rotation = Math.atan2(targetY - y, targetX - x);

        // Slash animation properties
        this.animationProgress = 0;
        this.slashPhase = 0; // 0 = start, 1 = middle, 2 = end

        // Create slash particles
        this.slashParticles = [];
        for (let i = 0; i < 12; i++) {
            this.slashParticles.push({
                x: x + (Math.random() - 0.5) * this.slashWidth,
                y: y + (Math.random() - 0.5) * this.slashHeight,
                vx: (Math.random() - 0.5) * 16,
                vy: (Math.random() - 0.5) * 16,
                life: 20 + Math.random() * 10,
                maxLife: 20 + Math.random() * 10,
                size: Math.random() * 3 + 1
            });
        }
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;
        this.animationProgress += 0.1 * timeScale;

        // Update slash phase
        if (this.animationProgress < 0.3) {
            this.slashPhase = 0;
        } else if (this.animationProgress < 0.7) {
            this.slashPhase = 1;
        } else {
            this.slashPhase = 2;
        }

        // Update particles
        this.slashParticles.forEach((particle, index) => {
            particle.x += particle.vx * timeScale;
            particle.y += particle.vy * timeScale;
            particle.life -= timeScale;

            // Remove dead particles
            if (particle.life <= 0) {
                this.slashParticles.splice(index, 1);
            }
        });
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Draw the main slash effect
        const slashIntensity = Math.sin(this.animationProgress * Math.PI) * 0.5 + 0.5;

        // Main slash line
        ctx.strokeStyle = `rgba(255, 255, 255, ${slashIntensity})`;
        ctx.lineWidth = 6;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 15;
        ctx.lineCap = 'round';

        // Draw slash based on phase
        if (this.slashPhase === 0) {
            // Slash appears
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.3, -this.slashHeight * 0.3);
            ctx.lineTo(this.slashWidth * 0.3, this.slashHeight * 0.3);
            ctx.stroke();
        } else if (this.slashPhase === 1) {
            // Full slash
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.5, -this.slashHeight * 0.5);
            ctx.lineTo(this.slashWidth * 0.5, this.slashHeight * 0.5);
            ctx.stroke();
        } else {
            // Slash fades
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.2, -this.slashHeight * 0.2);
            ctx.lineTo(this.slashWidth * 0.2, this.slashHeight * 0.2);
            ctx.stroke();
        }

        // Draw energy aura
        ctx.strokeStyle = `rgba(0, 255, 255, ${slashIntensity * 0.6})`;
        ctx.lineWidth = 3;
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, this.slashWidth * 0.4, 0, Math.PI * 2);
        ctx.stroke();

        // Draw particles
        this.slashParticles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(particle.x - this.x, particle.y - this.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.shadowBlur = 0;
        ctx.restore();
    }
}

// Yasuo's Ultimate Slash Effect class
class YasuoUltimateSlashEffect {
    constructor(x, y, targetX, targetY, damage = 2.5) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.damage = damage;
        this.life = 40; // Longer duration for slash effect
        this.maxLife = 40;

        // Slash properties
        this.slashWidth = 50;
        this.slashHeight = 30;
        this.rotation = Math.atan2(targetY - y, targetX - x);

        // Animation properties
        this.animationProgress = 0;
        this.slashPhase = 0; // 0 = appear, 1 = full, 2 = fade

        // Create slash particles
        this.slashParticles = [];
        for (let i = 0; i < 15; i++) {
            this.slashParticles.push({
                x: x + (Math.random() - 0.5) * this.slashWidth,
                y: y + (Math.random() - 0.5) * this.slashHeight,
                vx: (Math.random() - 0.5) * 24,
                vy: (Math.random() - 0.5) * 24,
                life: 25 + Math.random() * 15,
                maxLife: 25 + Math.random() * 15,
                size: Math.random() * 4 + 2
            });
        }

        // Create wind trail effect
        this.windTrail = [];
        for (let i = 0; i < 8; i++) {
            this.windTrail.push({
                x: x + (Math.random() - 0.5) * 20,
                y: y + (Math.random() - 0.5) * 20,
                life: 15 - i * 2,
                maxLife: 15 - i * 2,
                size: Math.random() * 3 + 1
            });
        }
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;
        this.animationProgress += 0.15 * timeScale;

        // Update slash phase
        if (this.animationProgress < 0.3) {
            this.slashPhase = 0;
        } else if (this.animationProgress < 0.7) {
            this.slashPhase = 1;
        } else {
            this.slashPhase = 2;
        }

        // Update particles
        this.slashParticles.forEach((particle, index) => {
            particle.x += particle.vx * timeScale;
            particle.y += particle.vy * timeScale;
            particle.life -= timeScale;

            // Remove dead particles
            if (particle.life <= 0) {
                this.slashParticles.splice(index, 1);
            }
        });

        // Update wind trail
        this.windTrail.forEach(particle => {
            particle.life -= timeScale;
        });
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Draw wind trail first
        this.windTrail.forEach(particle => {
            if (particle.life > 0) {
                const alpha = particle.life / particle.maxLife;
                ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.6})`;
                ctx.beginPath();
                ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Draw the main slash effect
        const slashIntensity = Math.sin(this.animationProgress * Math.PI) * 0.5 + 0.5;

        // Main slash line
        ctx.strokeStyle = `rgba(255, 255, 255, ${slashIntensity})`;
        ctx.lineWidth = 8;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 20;
        ctx.lineCap = 'round';

        // Draw slash based on phase
        if (this.slashPhase === 0) {
            // Slash appears
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.3, -this.slashHeight * 0.3);
            ctx.lineTo(this.slashWidth * 0.3, this.slashHeight * 0.3);
            ctx.stroke();
        } else if (this.slashPhase === 1) {
            // Full slash
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.5, -this.slashHeight * 0.5);
            ctx.lineTo(this.slashWidth * 0.5, this.slashHeight * 0.5);
            ctx.stroke();
        } else {
            // Slash fades
            ctx.beginPath();
            ctx.moveTo(-this.slashWidth * 0.2, -this.slashHeight * 0.2);
            ctx.lineTo(this.slashWidth * 0.2, this.slashHeight * 0.2);
            ctx.stroke();
        }

        // Draw energy aura
        ctx.strokeStyle = `rgba(0, 255, 255, ${slashIntensity * 0.8})`;
        ctx.lineWidth = 4;
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(0, 0, this.slashWidth * 0.5, 0, Math.PI * 2);
        ctx.stroke();

        // Draw particles
        this.slashParticles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(particle.x - this.x, particle.y - this.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.shadowBlur = 0;
        ctx.restore();
    }
}

// Teleport Slash class - Zoro's teleportation ability
class TeleportSlash {
    constructor(startX, startY, endX, endY, damage = 15) {
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.midX = (startX + endX) / 2;
        this.midY = (startY + endY) / 2;
        this.endY = endY;
        this.damage = damage;
        this.life = 60; // 1 second duration
        this.slashWidth = 30; // Width of the slash area
        this.hitEnemies = []; // Track which enemies this slash has already hit

        // Calculate direction and distance
        const dx = endX - startX;
        const dy = endY - startY;
        this.distance = Math.sqrt(dx * dx + dy * dy);
        this.direction = Math.atan2(dy, dx);

        // Calculate perpendicular direction for slash width
        this.perpendicularDir = this.direction + Math.PI / 2;

        // Teleportation effect properties
        this.teleportParticles = [];
        this.slashParticles = [];

        // Create teleportation particles along the path
        for (let i = 0; i < 20; i++) {
            const progress = i / 19; // 0 to 1
            const x = startX + dx * progress;
            const y = startY + dy * progress;

            this.teleportParticles.push({
                x: x,
                y: y,
                life: 60 - i * 2,
                maxLife: 60 - i * 2,
                size: Math.random() * 4 + 2,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8
            });
        }

        // Create slash particles
        for (let i = 0; i < 15; i++) {
            this.slashParticles.push({
                x: this.midX + (Math.random() - 0.5) * this.slashWidth,
                y: this.midY + (Math.random() - 0.5) * this.slashWidth,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 0.5) * 12,
                life: 30 + Math.random() * 30,
                maxLife: 30 + Math.random() * 30,
                size: Math.random() * 3 + 1
            });
        }
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;

        // Update teleportation particles
        this.teleportParticles.forEach(particle => {
            particle.x += particle.vx * timeScale;
            particle.y += particle.vy * timeScale;
            particle.life -= timeScale;
        });

        // Update slash particles
        this.slashParticles.forEach(particle => {
            particle.x += particle.vx * timeScale;
            particle.y += particle.vy * timeScale;
            particle.life -= timeScale;
        });

        // Remove dead particles
        this.teleportParticles = this.teleportParticles.filter(p => p.life > 0);
        this.slashParticles = this.slashParticles.filter(p => p.life > 0);
    }

    draw() {
        // Draw teleportation trail
        ctx.save();

        // Draw the main slash line
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 6;
        ctx.shadowColor = '#00ff00';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(this.startX, this.startY);
        ctx.lineTo(this.endX, this.endY);
        ctx.stroke();

        // Draw slash area (rectangular area around the line)
        ctx.strokeStyle = 'rgba(0, 255, 0, 0.3)';
        ctx.lineWidth = this.slashWidth;
        ctx.beginPath();
        ctx.moveTo(this.startX, this.startY);
        ctx.lineTo(this.endX, this.endY);
        ctx.stroke();

        // Reset shadow
        ctx.shadowBlur = 0;

        // Draw teleportation particles
        this.teleportParticles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(0, 255, 0, ${alpha})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw slash particles
        this.slashParticles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw start and end points with special effects
        ctx.fillStyle = '#00ff00';
        ctx.shadowColor = '#00ff00';
        ctx.shadowBlur = 20;

        // Start point
        ctx.beginPath();
        ctx.arc(this.startX, this.startY, 8, 0, Math.PI * 2);
        ctx.fill();

        // End point
        ctx.beginPath();
        ctx.arc(this.endX, this.endY, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.restore();
    }

    // Check if a point is within the slash area
    isPointInSlashArea(x, y) {
        // Calculate distance from point to the line segment
        const A = x - this.startX;
        const B = y - this.startY;
        const C = this.endX - this.startX;
        const D = this.endY - this.startY;

        const dot = A * C + B * D;
        const lenSq = C * C + D * D;

        let param = -1;
        if (lenSq !== 0) param = dot / lenSq;

        let xx, yy;
        if (param < 0) {
            xx = this.startX;
            yy = this.startY;
        } else if (param > 1) {
            xx = this.endX;
            yy = this.endY;
        } else {
            xx = this.startX + param * C;
            yy = this.startY + param * D;
        }

        const dx = x - xx;
        const dy = y - yy;
        const distance = Math.sqrt(dx * dx + dy * dy);

        return distance <= this.slashWidth / 2;
    }
}

// Ball class
class Ball {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * type.speed * 2;
        this.vy = (Math.random() - 0.5) * type.speed * 2;
        this.type = type;
        this.size = type.size;
        this.color = type.color;
        this.health = type.health;
        this.maxHealth = type.health;
        this.lastShot = 0; // Track last arrow shot time
        this.bonusArrows = 0; // Track bonus arrows for Arrow ball
        this.isShooting = false; // Prevent multiple volleys from starting
        this.rotation = 0; // Track rotation angle
        this.rotationSpeed = 0.02; // How fast the ball spins

        // Luffy-specific properties
        this.isStretching = false;
        this.stretchTimer = 0;
        this.stretchDirection = 0;
        this.stretchTimer = 0;
        this.stretchDirection = 0;
        this.originalSize = type.size;
        this.stretchHitTargets = []; // Track enemies hit during current stretch

        // Naruto-specific properties
        this.shadowClones = [];
        this.maxClones = 6;
        this.rasenganTimer = 0;
        this.isThrowingRasengan = false;

        // Yasuo-specific properties
        this.windWallTimer = 0;
        this.isWindWallActive = false;
        this.windWallDuration = 0;
        this.steelTempestStacks = 0;
        this.ultimateTimer = 0;
        this.isUsingUltimate = false;
        this.ultimateTarget = null;
        this.ultimateSlashCount = 0;
        this.earthquakeEffects = [];

        // Blitzcrank-specific properties
        this.hookTimer = 0;
        this.isThrowingHook = false;
        this.staticFieldTimer = 0;
        this.isUsingStaticField = false;

        // Zoro-specific properties
        this.flyingSlashTimer = 0;
        this.isFlyingSlash = false;
        this.santoryuMode = false; // Three-sword style mode when low HP
        this.santoryuTimer = 0;
        this.lastSlashDirection = 0; // Track last slash direction for combo attacks
        this.slashCombo = 0; // Track combo count for increasing damage
        this.teleportSlashTimer = 0; // Timer for teleport slash ability
        this.isTeleporting = false; // Prevent multiple teleportations
        this.teleportTarget = null; // Store target for teleportation
        this.teleportFlash = false; // Flash effect after teleportation
        this.breakFreeEffect = false; // Visual effect when breaking free from stun
        this.breakFreeTimer = 0; // Timer for break free effect

        // Legolas-specific properties
        this.swiftShotTimer = 0; // Timer for rapid-fire arrows
        this.isUsingSwiftShot = false; // Prevent multiple swift shots
        this.mirkwoodStance = false; // Stationary stance for increased accuracy
        this.stanceTimer = 0; // Timer for stance duration
        this.stanceCooldown = 0; // Cooldown before stance can reactivate
        this.thranduilBlessingTimer = 0; // Timer for invincibility blessing
        this.isBlessed = false; // Blessing active status
        this.blessingDuration = 0; // Duration of blessing effect

        // Stun properties for all balls
        this.isStunned = false;
        this.stunTimer = 0;

        // Tornado lift effect properties
        this.tornadoLiftEffect = null;

        // Taunt properties for all balls (used by Axe's Berserker's Call)
        this.isTaunted = false; // Whether this ball is taunted
        this.tauntTarget = null; // Target to move towards when taunted
        this.tauntTimer = 0; // Duration of taunt effect

        // Axe-specific properties
        this.counterHelixHits = 0; // Track collision hits for Counter Helix
        this.berserkerCallTimer = 0; // Timer for Berserker's Call ability
        this.isUsingBerserkerCall = false; // Prevent multiple taunts
        this.cullingBladeActive = false; // Ultimate ability status
        this.cullingBladeTarget = null; // Target for execution
        this.berserkerCallRangeEffect = null; // Visual range effect for Berserker's Call

        // Teemo-specific properties
        this.blindingDartTimer = 0; // Timer for Blinding Dart ability
        this.isUsingBlindingDart = false; // Prevent multiple blinding darts
        this.moveQuickTimer = 0; // Timer for Move Quick ability
        this.isUsingMoveQuick = false; // Move Quick active status
        this.moveQuickDuration = 0; // Duration of Move Quick effect
        this.noxiousTrapTimer = 0; // Timer for Noxious Trap ability
        this.isPlacingTrap = false; // Prevent multiple trap placements
        this.stealthTimer = 0; // Timer for stealth when standing still
        this.isStealthed = false; // Stealth active status
        this.originalSpeed = type.speed; // Store original speed for Move Quick

        // Status effect properties
        this.poisonTimer = 0; // Poison effect timer
        this.poisonDamage = 0; // Poison damage per second
        this.teemoInitialized = false; // Track if Teemo has been initialized
    }

    update(deltaTime, timeScale = 1.0) {

        // Handle stun effect - prevent movement if stunned
        if (this.isStunned) {
            this.stunTimer -= deltaTime;

            // Handle tornado lift effect if active
            if (this.tornadoLiftEffect) {
                this.updateTornadoLiftEffect(deltaTime);
            }

            if (this.stunTimer <= 0) {
                this.isStunned = false;
                // Reset tornado lift effect
                if (this.tornadoLiftEffect) {
                    this.y = this.tornadoLiftEffect.startY;
                    this.size = this.tornadoLiftEffect.originalSize;
                    this.tornadoLiftEffect = null;
                }
                console.log(this.type.name + ' stun ended');
            }
            // Don't move or update abilities while stunned
            return;
        }

        // Handle status effects

        // Poison effect - damage over time
        if (this.poisonTimer > 0) {
            this.poisonTimer -= deltaTime;
            if (this.poisonTimer % 1000 < deltaTime) { // Every 1 second
                if (true) {
                    this.health -= this.poisonDamage;
                    console.log(this.type.name + ' took', this.poisonDamage, 'poison damage!');
                }
            }
            if (this.poisonTimer <= 0) {
                this.poisonDamage = 0;
                console.log(this.type.name + ' poison effect ended');
            }
        }

        // Handle taunt effect - move towards taunt target if taunted
        if (this.isTaunted && this.tauntTarget && this.tauntTimer > 0) {
            this.tauntTimer -= deltaTime;

            // Calculate current direction to taunt target (Axe's current position)
            const dx = this.tauntTarget.x - this.x;
            const dy = this.tauntTarget.y - this.y;
            const currentDirection = Math.atan2(dy, dx);

            // Move towards taunt target's current position
            const tauntSpeed = 8; // Speed when taunted
            this.vx = Math.cos(currentDirection) * tauntSpeed;
            this.vy = Math.sin(currentDirection) * tauntSpeed;

            if (this.tauntTimer <= 0) {
                this.isTaunted = false;
                this.tauntTarget = null;
                console.log(this.type.name + ' taunt effect ended');
            }
        }

        // Apply gravity and friction only if not in Mirkwood Stance
        if (!this.mirkwoodStance) {
            this.vy += GRAVITY * timeScale;
            this.vx *= Math.pow(FRICTION, timeScale);
            this.vy *= Math.pow(FRICTION, timeScale);

            // Update position
            this.x += this.vx * timeScale;
            this.y += this.vy * timeScale;
        } else {
            // In Mirkwood Stance - completely immobilize
            this.vx = 0;
            this.vy = 0;
            // Don't apply gravity, friction, or position updates
        }

        // Speed cap - limit maximum velocity to 12 and minimum to 4
        const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (currentSpeed > 10) {
            const scale = 10 / currentSpeed;
            this.vx *= scale;
            this.vy *= scale;
        } else if (currentSpeed < 4 && currentSpeed > 0) {
            const scale = 4 / currentSpeed;
            this.vx *= scale;
            this.vy *= scale;
        }

        // Arrow shooting for Arrow ball
        if (this.type.ability === 'shoot') {
            // Make the Arrow ball rotate
            this.rotation += this.rotationSpeed;

            this.lastShot += deltaTime;
            if (this.lastShot >= 3000 && !this.isShooting) { // 3 seconds = 3000ms and not currently shooting
                this.isShooting = true; // Mark as shooting to prevent multiple volleys

                // Shoot multiple arrows based on hit count with delay
                const arrowCount = 1 + this.bonusArrows; // Start with 1, add bonus arrows
                for (let i = 0; i < arrowCount; i++) {
                    setTimeout(() => {
                        // Capture the rotation at the moment of shooting
                        const shootRotation = this.rotation;
                        this.shootArrow(shootRotation);
                        // Reset timer only after the last arrow is shot
                        if (i === arrowCount - 1) {
                            this.lastShot = 0;
                            this.isShooting = false; // Allow next volley to start
                            console.log('Arrow volley complete! Timer reset. Bonus arrows:', this.bonusArrows);
                        }
                    }, i * 100); // 100ms delay between each arrow
                }
                console.log('Arrow ball started shooting', arrowCount, 'arrows! Bonus arrows:', this.bonusArrows);
            }
        }

        // Luffy's stretching ability
        if (this.type.ability === 'stretch') {
            this.stretchTimer += deltaTime;

            // Randomly trigger stretching every 4-5 seconds
            if (this.stretchTimer >= 4000 + Math.random() * 1000 && !this.isStretching) {
                this.isStretching = true;
                this.stretchDirection = Math.random() * Math.PI * 2; // Random direction
                this.stretchTimer = 0;
                this.stretchHitTargets = []; // Reset hit targets for new stretch

                // Play rubber stretch sound
                playSound(sounds.luffy_rubber_stretch);

                console.log('Luffy is stretching! Direction:', this.stretchDirection);
            }

            // Handle stretching animation
            if (this.isStretching) {
                // Stretch the ball in the direction
                const stretchFactor = 1.5 + Math.sin(this.stretchTimer / 100) * 0.5; // Pulsing stretch
                this.size = this.originalSize * stretchFactor;

                // Add extra speed boost while stretching
                const speedBoost = 1.5;
                this.vx *= speedBoost;
                this.vy *= speedBoost;

                // End stretching after 1 second
                if (this.stretchTimer >= 1000) {
                    this.isStretching = false;
                    this.size = this.originalSize;
                    console.log('Luffy finished stretching!');
                }
            }
        }

        // Naruto's shadow clone ability
        if (this.type.ability === 'shadow_clone') {
            // Clones are now created on collision instead of intervals
            // Remove automatic clone creation timer

            // Update shadow clones
            for (let i = this.shadowClones.length - 1; i >= 0; i--) {
                const clone = this.shadowClones[i];
                clone.x += clone.vx;
                clone.y += clone.vy;
                clone.life -= deltaTime;

                // Remove dead clones
                if (clone.life <= 0) {
                    this.shadowClones.splice(i, 1);
                    console.log('Shadow clone disappeared! Remaining clones:', this.shadowClones.length);
                }

                // Bounce clones off walls
                if (clone.x - clone.size < 0 || clone.x + clone.size > CANVAS_WIDTH) {
                    clone.vx = -clone.vx;
                }
                if (clone.y - clone.size < 0 || clone.y + clone.size > CANVAS_HEIGHT) {
                    clone.vy = -clone.vy;
                }

                // Shadow clone Rasengan ability
                clone.rasenganTimer += deltaTime;

                // Clones throw Rasengans every 3-4 seconds
                if (clone.rasenganTimer >= 3000 + Math.random() * 1000 && !clone.isThrowingRasengan) {
                    clone.isThrowingRasengan = true;
                    clone.rasenganTimer = 0;

                    // Find target (other character)
                    const target = balls.find(ball => ball !== clone);
                    if (target) {
                        // Create Rasengan for clone using the proper class
                        const rasengan = new Rasengan(clone.x, clone.y, target.x, target.y, this);
                        if (!window.rasengans) window.rasengans = [];
                        window.rasengans.push(rasengan);
                    }

                    // Reset throwing flag after a short delay
                    setTimeout(() => {
                        if (clone) clone.isThrowingRasengan = false;
                    }, 500);
                }
            }

            // Naruto's Rasengan ability
            this.rasenganTimer += deltaTime;

            // Throw Rasengan every 2-3 seconds
            if (this.rasenganTimer >= 2000 + Math.random() * 1000 && !this.isThrowingRasengan) {
                this.isThrowingRasengan = true;
                this.rasenganTimer = 0;

                // Find target (other character)
                const target = balls.find(ball => ball !== this);
                if (target) {
                    this.throwRasengan(target);
                }

                // Reset throwing flag after a short delay
                setTimeout(() => {
                    this.isThrowingRasengan = false;
                }, 500);
            }
        }

        // Yasuo's wind technique abilities
        if (this.type.ability === 'wind_technique') {
            // Wind Wall ability (W) - blocks projectiles
            this.windWallTimer += deltaTime;
            if (this.windWallTimer >= 8000 + Math.random() * 4000 && !this.isWindWallActive) { // Every 8-12 seconds
                this.isWindWallActive = true;
                this.windWallDuration = 1500; // Wind Wall lasts 1.5 seconds
                this.windWallTimer = 0;
                console.log('Yasuo activated Wind Wall!');

                // Deactivate Wind Wall after duration
                setTimeout(() => {
                    this.isWindWallActive = false;
                    console.log('Yasuo Wind Wall deactivated');
                }, this.windWallDuration);
            }

            // Ultimate ability - triggered when tornado hits
            if (this.isUsingUltimate) {
                this.ultimateTimer += deltaTime;

                // Create slashes every 200ms during ultimate
                if (this.ultimateTimer % 200 < deltaTime) {
                    this.createUltimateSlash();
                    this.ultimateSlashCount++;
                }

                // End ultimate after stun duration (2 seconds)
                if (this.ultimateTimer >= 2000) {
                    this.endUltimate();
                }
            }
        }

        // Blitzcrank's hook and lightning abilities
        if (this.type.ability === 'hook_lightning') {
            // Rocket Grab (Q) - throws hook every 8-12 seconds
            this.hookTimer += deltaTime;
            if (this.hookTimer >= 8000 + Math.random() * 4000 && !this.isThrowingHook) { // Every 8-12 seconds
                this.isThrowingHook = true;
                this.hookTimer = 0;

                // Find nearest enemy to hook
                const nearestEnemy = balls.find(ball => ball !== this && ball.type.ability !== 'hook_lightning');
                if (nearestEnemy) {
                    this.throwHook(nearestEnemy);
                    console.log('Blitzcrank threw a hook at', nearestEnemy.type.name);
                }

                // Reset hook ability after 2 seconds
                setTimeout(() => {
                    this.isThrowingHook = false;
                }, 2000);
            }

            // Static Field (R) - lightning damage with ~7.5s cooldown
            this.staticFieldTimer += deltaTime;

            // Only attempt to use if cooldown is met (using a fixed threshold to avoid jitter)
            if (this.staticFieldTimer >= 7500 && !this.isUsingStaticField) {
                // Check if any enemy is within range before activating
                const staticFieldRange = 80;
                let enemyInRange = false;

                for (const otherBall of balls) {
                    if (otherBall !== this && otherBall.health > 0) {
                        const dx = otherBall.x - this.x;
                        const dy = otherBall.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance <= staticFieldRange) {
                            enemyInRange = true;
                            break;
                        }
                    }
                }

                if (enemyInRange) {
                    this.isUsingStaticField = true;
                    this.staticFieldTimer = 0; // Reset cooldown ONLY on successful use

                    this.useStaticField();
                    console.log('Blitzcrank activated Static Field immediately upon enemy entry!');

                    // Reset static field ability after 3 seconds
                    setTimeout(() => {
                        this.isUsingStaticField = false;
                    }, 3000);
                }
                // If no enemy in range, do nothing. Timer continues to accumulate,
                // ensuring immediate activation on next frame if an enemy enters.
            }
        }

        // Zoro's three-sword style abilities
        if (this.type.ability === 'three_sword_style') {
            // Update break free effect timer
            if (this.breakFreeEffect && this.breakFreeTimer > 0) {
                this.breakFreeTimer -= deltaTime;
                if (this.breakFreeTimer <= 0) {
                    this.breakFreeEffect = false;
                }
            }

            // Santoryu Mode activation when health is low (below 30%)
            if (this.health <= this.maxHealth * 0.3 && !this.santoryuMode) {
                this.santoryuMode = true;
                this.santoryuTimer = 10000; // 10 seconds of enhanced mode

                // Break out of stun when entering Santoryu Mode
                if (this.isStunned) {
                    this.isStunned = false;
                    this.stunTimer = 0;
                    this.breakFreeEffect = true;
                    this.breakFreeTimer = 60; // 1 second effect
                    console.log('Zoro broke free from stun with Santoryu Mode!');
                }

                // Also break out of tornado lift effect if active
                if (this.tornadoLiftEffect) {
                    this.y = this.tornadoLiftEffect.startY;
                    this.size = this.tornadoLiftEffect.originalSize;
                    this.tornadoLiftEffect = null;
                    this.breakFreeEffect = true;
                    this.breakFreeTimer = 60; // 1 second effect
                    console.log('Zoro broke free from tornado lift with Santoryu Mode!');
                }

                // Play Santoryu mode sound
                playSound(sounds.zoro_santoryu_mode);

                console.log('Zoro activated Santoryu Mode!');
            }

            // Update Santoryu Mode timer
            if (this.santoryuMode) {
                this.santoryuTimer -= deltaTime;
                if (this.santoryuTimer <= 0) {
                    this.santoryuMode = false;
                    console.log('Zoro\'s Santoryu Mode ended');
                }
            }

            // Teleport Slash ability - teleports and slashes enemies every 6-8 seconds
            this.teleportSlashTimer += deltaTime;
            const teleportInterval = this.santoryuMode ? 4000 : 6000; // Faster in Santoryu mode
            if (this.teleportSlashTimer >= teleportInterval + Math.random() * 2000 && !this.isTeleporting) {
                this.isTeleporting = true;
                this.teleportSlashTimer = 0;

                // Find nearest enemy for targeting
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== this && ball.health > 0) {
                        const dx = ball.x - this.x;
                        const dy = ball.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    this.teleportTarget = nearestEnemy;
                    this.performTeleportSlash(nearestEnemy);
                    console.log('Zoro preparing Teleport Slash to', nearestEnemy.type.name);
                }

                // Reset teleport ability
                setTimeout(() => {
                    this.isTeleporting = false;
                }, 2000);
            }

            // Flying Slash ability - shoots sword energy every 4-6 seconds
            this.flyingSlashTimer += deltaTime;
            const slashInterval = this.santoryuMode ? 2000 : 4000; // Faster in Santoryu mode
            if (this.flyingSlashTimer >= slashInterval + Math.random() * 2000 && !this.isFlyingSlash) {
                this.isFlyingSlash = true;
                this.flyingSlashTimer = 0;

                // Find nearest enemy for targeting
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== this && ball.health > 0) {
                        const dx = ball.x - this.x;
                        const dy = ball.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    // Calculate direction to enemy
                    const dx = nearestEnemy.x - this.x;
                    const dy = nearestEnemy.y - this.y;
                    const direction = Math.atan2(dy, dx);

                    // Increase combo and damage
                    this.slashCombo++;
                    const baseDamage = this.santoryuMode ? 12 : 8;
                    const comboDamage = baseDamage + this.slashCombo;

                    // Create flying slash
                    const flyingSlash = new FlyingSlash(this.x, this.y, direction, comboDamage);
                    flyingSlashes.push(flyingSlash);

                    // Play flying slash sound
                    playSound(sounds.zoro_flying_slash);

                    this.lastSlashDirection = direction;
                    console.log('Zoro used Flying Slash! Combo:', this.slashCombo, 'Damage:', comboDamage);

                    // In Santoryu mode, shoot multiple slashes
                    if (this.santoryuMode) {
                        setTimeout(() => {
                            const slash2 = new FlyingSlash(this.x, this.y, direction + 0.3, comboDamage);
                            flyingSlashes.push(slash2);
                        }, 200);
                        setTimeout(() => {
                            const slash3 = new FlyingSlash(this.x, this.y, direction - 0.3, comboDamage);
                            flyingSlashes.push(slash3);
                        }, 400);
                    }
                }

                // Reset flying slash ability
                setTimeout(() => {
                    this.isFlyingSlash = false;
                }, 1000);
            }
        }

        // Legolas's elven archery abilities
        if (this.type.ability === 'elven_archery') {
            // Swift Shot - rapid-fire arrows every 2-3 seconds
            this.swiftShotTimer += deltaTime;
            const swiftShotInterval = 2000 + Math.random() * 1000; // 2-3 seconds
            if (this.swiftShotTimer >= swiftShotInterval && !this.isUsingSwiftShot) {
                this.isUsingSwiftShot = true;
                this.swiftShotTimer = 0;

                // Find nearest enemy for targeting
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== this && ball.health > 0) {
                        const dx = ball.x - this.x;
                        const dy = ball.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    // Calculate direction to enemy
                    const dx = nearestEnemy.x - this.x;
                    const dy = nearestEnemy.y - this.y;
                    const direction = Math.atan2(dy, dx);

                    // Shoot arrows based on stance - 5 in Mirkwood Stance, 3 normally
                    const arrowCount = this.mirkwoodStance ? 5 : 3;
                    const spreadAngle = this.mirkwoodStance ? 0.15 : 0.2; // Tighter spread in stance

                    for (let i = 0; i < arrowCount; i++) {
                        setTimeout(() => {
                            // Recalculate direction to ensure accuracy even if enemy moved
                            if (nearestEnemy && nearestEnemy.health > 0) {
                                const dx = nearestEnemy.x - this.x;
                                const dy = nearestEnemy.y - this.y;
                                const currentDirection = Math.atan2(dy, dx);

                                // Shoot straight at the target (removed spread logic)
                                const elvenArrow = new ElvenArrow(this.x, this.y, currentDirection, this.mirkwoodStance ? 8 : 5);
                                if (!window.elvenArrows) window.elvenArrows = [];
                                window.elvenArrows.push(elvenArrow);

                                // Play arrow shoot sound
                                playRandomSound(sounds.arrow_shoot);
                            }
                        }, i * 150); // 150ms delay between arrows
                    }

                    console.log(`Legolas used Swift Shot! ${arrowCount} arrows fired at ${nearestEnemy.type.name}`);
                }

                // Reset swift shot ability
                setTimeout(() => {
                    this.isUsingSwiftShot = false;
                }, 1000);
            }

            // Mirkwood Stance - automatically activates when HP is low
            if (this.health <= 50 && !this.mirkwoodStance && this.stanceTimer <= 0 && this.stanceCooldown <= 0) {
                this.mirkwoodStance = true;
                this.stanceTimer = 3000; // 3 seconds of enhanced stance

                // Play Mirkwood stance sound
                playSound(sounds.legolas_mirkwood_stance);

                console.log('Legolas entered Mirkwood Stance due to low HP! Timer set to:', this.stanceTimer);
            }

            // Update stance timer
            if (this.mirkwoodStance && this.stanceTimer > 0) {
                this.stanceTimer -= deltaTime;
                console.log('Legolas stance timer:', this.stanceTimer.toFixed(0), 'ms remaining');
                if (this.stanceTimer <= 0) {
                    this.mirkwoodStance = false;
                    this.stanceCooldown = 25000; // 25 second cooldown before can reactivate

                    // Give Legolas a speed boost in a random direction when stance ends
                    const randomAngle = Math.random() * Math.PI * 2; // Random direction (0 to 2π)
                    this.vx = Math.cos(randomAngle) * 12; // Speed of 12 in random X direction
                    this.vy = Math.sin(randomAngle) * 12; // Speed of 12 in random Y direction

                    console.log('Legolas\'s Mirkwood Stance ended - can move again! Cooldown set to:', this.stanceCooldown);
                    console.log('Speed boost applied! Direction:', (randomAngle * 180 / Math.PI).toFixed(0) + '°', 'Speed: 3');
                }
            }

            // Update stance cooldown
            if (this.stanceCooldown > 0) {
                this.stanceCooldown -= deltaTime;
                if (this.stanceCooldown <= 0) {
                    console.log('Legolas stance cooldown ended - can enter stance again');
                }
            }

            // Thranduil's Blessing - temporary invincibility every 15-20 seconds
            this.thranduilBlessingTimer += deltaTime;
            const blessingInterval = 15000 + Math.random() * 5000; // 15-20 seconds
            if (this.thranduilBlessingTimer >= blessingInterval && !this.isBlessed) {
                this.isBlessed = true;
                this.blessingDuration = 3000; // 3 seconds of blessing
                this.thranduilBlessingTimer = 0;
                console.log('Legolas received Thranduil\'s Blessing!');
            }

            // Update blessing duration
            if (this.isBlessed && this.blessingDuration > 0) {
                this.blessingDuration -= deltaTime;
                if (this.blessingDuration <= 0) {
                    this.isBlessed = false;
                    console.log('Legolas\'s blessing ended');
                }
            }
        }

        // Axe's warrior abilities
        if (this.type.ability === 'axe_warrior') {
            // Berserker's Call (Q) - taunt enemies every 7 seconds
            this.berserkerCallTimer += deltaTime;
            const berserkerCallInterval = 7000; // 7 seconds
            if (this.berserkerCallTimer >= berserkerCallInterval && !this.isUsingBerserkerCall) {
                this.isUsingBerserkerCall = true;
                this.berserkerCallTimer = 0;

                // Find nearest enemy to taunt
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== this && ball.health > 0) {
                        const dx = ball.x - this.x;
                        const dy = ball.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    // Check if enemy is within Berserker's Call range
                    const berserkerCallRange = 120; // Range in pixels
                    const dx = nearestEnemy.x - this.x;
                    const dy = nearestEnemy.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance <= berserkerCallRange) {
                        // Apply taunt effect - enemy moves towards Axe for 1.5 seconds
                        nearestEnemy.isTaunted = true;
                        nearestEnemy.tauntTarget = this;
                        nearestEnemy.tauntTimer = 1500; // 1.5 seconds

                        console.log('Axe used Berserker\'s Call on', nearestEnemy.type.name, '! Range:', distance.toFixed(1), 'pixels');

                        // Create success range effect
                        if (!window.berserkerCallRangeEffects) window.berserkerCallRangeEffects = [];
                        window.berserkerCallRangeEffects.push(new BerserkerCallRangeEffect(this.x, this.y, true, distance));
                    } else {
                        console.log('Axe\'s Berserker\'s Call failed -', nearestEnemy.type.name, 'is too far away (', distance.toFixed(1), 'pixels >', berserkerCallRange, 'pixels)');

                        // Create failure range effect
                        if (!window.berserkerCallRangeEffects) window.berserkerCallRangeEffects = [];
                        window.berserkerCallRangeEffects.push(new BerserkerCallRangeEffect(this.x, this.y, false, distance));
                    }
                }

                // Reset Berserker's Call ability
                setTimeout(() => {
                    this.isUsingBerserkerCall = false;
                }, 1000);
            }

            // Culling Blade (Ultimate) - activate when enemy has 25 HP or less
            if (!this.cullingBladeActive) {
                for (let ball of balls) {
                    if (ball !== this && ball.health > 0 && ball.health <= 25) {
                        this.cullingBladeActive = true;
                        this.cullingBladeTarget = ball;
                        console.log('Axe\'s Culling Blade is ready for', ball.type.name, '!');
                        break;
                    }
                }
            }
        }

        // Teemo's swift scout abilities
        if (this.type.ability === 'swift_scout') {
            // Log when Teemo is created (only once)
            if (!this.teemoInitialized) {
                console.log('Teemo initialized with abilities: Guerrilla Warfare, Blinding Dart, Move Quick, Noxious Trap');
                this.teemoInitialized = true;
            }
            // Guerrilla Warfare (Passive) - stealth when standing still
            const isMoving = Math.abs(this.vx) > 0.1 || Math.abs(this.vy) > 0.1;
            if (!isMoving) {
                this.stealthTimer += deltaTime;
                const stealthDelay = 2000; // 2 seconds to enter stealth
                if (this.stealthTimer >= stealthDelay && !this.isStealthed) {
                    this.isStealthed = true;
                    console.log('Teemo entered stealth mode!');
                }
            } else {
                this.stealthTimer = 0;
                if (this.isStealthed) {
                    this.isStealthed = false;
                    console.log('Teemo revealed from stealth!');
                }
            }

            // Blinding Dart (Q) - shoots poison dart every 3 seconds
            this.blindingDartTimer += deltaTime;
            const blindingDartInterval = 3000; // 3 seconds
            if (this.blindingDartTimer >= blindingDartInterval && !this.isUsingBlindingDart) {
                this.isUsingBlindingDart = true;
                this.blindingDartTimer = 0;

                // Find nearest enemy to shoot
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== this && ball.health > 0) {
                        const dx = ball.x - this.x;
                        const dy = ball.y - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    // Create Blinding Dart projectile
                    const dart = new BlindingDart(this.x, this.y, nearestEnemy.x, nearestEnemy.y);
                    blindingDarts.push(dart);

                    console.log('Teemo shot Blinding Dart at', nearestEnemy.type.name, '!');
                }

                // Reset Blinding Dart ability
                setTimeout(() => {
                    this.isUsingBlindingDart = false;
                }, 1000);
            }

            // Move Quick (W) - speed boost every 12 seconds
            this.moveQuickTimer += deltaTime;
            const moveQuickInterval = 12000; // 12 seconds
            if (this.moveQuickTimer >= moveQuickInterval && !this.isUsingMoveQuick) {
                this.isUsingMoveQuick = true;
                this.moveQuickTimer = 0;

                // Apply speed boost
                this.vx *= 2;
                this.vy *= 2;
                this.moveQuickDuration = 3000; // 3 seconds

                console.log('Teemo used Move Quick! Speed doubled for 3 seconds');
            }

            // Update Move Quick duration
            if (this.isUsingMoveQuick && this.moveQuickDuration > 0) {
                this.moveQuickDuration -= deltaTime;
                if (this.moveQuickDuration <= 0) {
                    // Reset speed to normal
                    this.vx = this.vx / 2;
                    this.vy = this.vy / 2;
                    this.isUsingMoveQuick = false;
                    console.log('Teemo\'s Move Quick ended - speed returned to normal');
                }
            }

            // Noxious Trap (R) - place mushrooms every 20 seconds
            this.noxiousTrapTimer += deltaTime;
            const noxiousTrapInterval = 20000; // 20 seconds
            if (this.noxiousTrapTimer >= noxiousTrapInterval && !this.isPlacingTrap) {
                this.isPlacingTrap = true;
                this.noxiousTrapTimer = 0;

                // Place mushroom trap at current position
                if (!window.noxiousTraps) window.noxiousTraps = [];
                const trap = new NoxiousTrap(this.x, this.y);
                window.noxiousTraps.push(trap);

                console.log('Teemo placed a Noxious Trap at', this.x.toFixed(1), this.y.toFixed(1));

                // Reset Noxious Trap ability
                setTimeout(() => {
                    this.isPlacingTrap = false;
                }, 1000);
            }
        }

        // Boundary collision - balls bounce off walls
        if (this.x - this.size < 0) {
            this.x = this.size;
            this.vx = Math.abs(this.vx); // Bounce right
        }
        if (this.x + this.size > CANVAS_WIDTH) {
            this.x = CANVAS_WIDTH - this.size;
            this.vx = -Math.abs(this.vx); // Bounce left
        }
        if (this.y - this.size < 0) {
            this.y = this.size;
            this.vy = Math.abs(this.vy); // Bounce down
        }
        if (this.y + this.size > CANVAS_HEIGHT) {
            this.y = CANVAS_HEIGHT - this.size;
            this.vy = -Math.abs(this.vy); // Bounce up
        }




    }



    draw() {
        if (this.type.ability === 'shoot') {
            // Draw Arrow character using image - make it bigger to match Luffy
            if (arrowCharacterImage.complete && arrowCharacterImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size

                // Save context, rotate, draw image, then restore
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.drawImage(arrowCharacterImage, -imageSize / 2, -imageSize / 2, imageSize, imageSize);
                ctx.restore();
            } else {
                // Fallback to red circle if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                console.log('Drawing fallback red circle for Arrow character');
            }
        } else if (this.type.ability === 'stretch') {
            // Draw Luffy with image and stretching effects
            if (luffyImage.complete && luffyImage.naturalWidth > 0) {
                if (this.isStretching) {
                    // Draw stretched Luffy using image with scaling effects
                    const stretchLength = this.size * 3; // Make image bigger like Arrow
                    const stretchWidth = this.size * 1.5;

                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.rotate(this.stretchDirection);

                    // Draw stretched Luffy image
                    ctx.drawImage(luffyImage, -stretchLength / 2, -stretchWidth / 2, stretchLength, stretchWidth);

                    ctx.restore();

                    // Add stretching particles
                    for (let i = 0; i < 3; i++) {
                        const particleX = this.x + (Math.random() - 0.5) * this.size * 2;
                        const particleY = this.y + (Math.random() - 0.5) * this.size * 2;
                        ctx.fillStyle = `rgba(0, 102, 255, ${0.3 + Math.random() * 0.4})`;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                } else {
                    // Draw normal Luffy using image
                    const imageSize = this.size * 3; // Make image 3x bigger than ball size like Arrow
                    ctx.drawImage(luffyImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);
                }
            } else {
                // Fallback to blue circle if image not loaded
                ctx.fillStyle = this.color;

                if (this.isStretching) {
                    // Draw stretched Luffy (elongated oval)
                    const stretchLength = this.size * 2;
                    const stretchWidth = this.size;

                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.rotate(this.stretchDirection);

                    // Draw stretched body
                    ctx.beginPath();
                    ctx.ellipse(0, 0, stretchLength, stretchWidth, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Add rubber-like texture
                    ctx.strokeStyle = '#0044cc';
                    ctx.lineWidth = 2;
                    ctx.stroke();

                    ctx.restore();

                    // Add stretching particles
                    for (let i = 0; i < 3; i++) {
                        const particleX = this.x + (Math.random() - 0.5) * this.size * 2;
                        const particleY = this.y + (Math.random() - 0.5) * this.size * 2;
                        ctx.fillStyle = `rgba(0, 102, 255, ${0.3 + Math.random() * 0.4})`;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                } else {
                    // Draw normal Luffy
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();

                    // Add Luffy's signature straw hat effect
                    ctx.strokeStyle = '#ffcc00';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
        } else if (this.type.ability === 'shadow_clone') {
            // Draw Naruto with image and shadow clone effects
            if (narutoImage.complete && narutoImage.naturalWidth > 0) {
                if (this.isStretching) {
                    // Draw stretched Naruto using image with scaling effects
                    const stretchLength = this.size * 3; // Make image bigger like Arrow
                    const stretchWidth = this.size * 1.5;

                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.rotate(this.stretchDirection);

                    // Draw stretched Naruto image
                    ctx.drawImage(narutoImage, -stretchLength / 2, -stretchWidth / 2, stretchLength, stretchWidth);

                    ctx.restore();

                    // Add stretching particles
                    for (let i = 0; i < 3; i++) {
                        const particleX = this.x + (Math.random() - 0.5) * this.size * 2;
                        const particleY = this.y + (Math.random() - 0.5) * this.size * 2;
                        ctx.fillStyle = `rgba(255, 102, 0, ${0.3 + Math.random() * 0.4})`;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                } else {
                    // Draw normal Naruto using image
                    const imageSize = this.size * 3; // Make image 3x bigger than ball size like Arrow
                    ctx.drawImage(narutoImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);
                }

                // Draw shadow clones
                this.shadowClones.forEach(clone => {
                    ctx.globalAlpha = clone.alpha;
                    ctx.drawImage(narutoImage, clone.x - clone.size, clone.y - clone.size, clone.size * 2, clone.size * 2);

                    // Add clone outline
                    ctx.strokeStyle = '#ff4400';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                });
                ctx.globalAlpha = 1.0; // Reset alpha
            } else {
                // Fallback to orange circle if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Add Naruto's signature headband effect
                ctx.strokeStyle = '#ffcc00';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 3, 0, Math.PI * 2);
                ctx.stroke();

                // Draw shadow clones
                this.shadowClones.forEach(clone => {
                    ctx.globalAlpha = clone.alpha;
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(clone.x, clone.y, clone.size, 0, Math.PI * 2);
                    ctx.fill();

                    // Add clone outline
                    ctx.strokeStyle = '#ff4400';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                });
                ctx.globalAlpha = 1.0; // Reset alpha
            }
        } else if (this.type.ability === 'wind_technique') {
            // Draw Yasuo with image and wind technique effects
            if (yasuoImage.complete && yasuoImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size
                ctx.drawImage(yasuoImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Draw Wind Wall if active
                if (this.isWindWallActive) {
                    ctx.strokeStyle = '#00ffff';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, 0, Math.PI * 2);
                    ctx.stroke();

                    // Add wind particles around the wall
                    for (let i = 0; i < 8; i++) {
                        const angle = (Date.now() * 0.002 + i * Math.PI * 2 / 8) % (Math.PI * 2);
                        const particleX = this.x + Math.cos(angle) * (this.size + 20);
                        const particleY = this.y + Math.sin(angle) * (this.size + 20);
                        ctx.fillStyle = `rgba(0, 255, 255, ${0.6 + Math.random() * 0.4})`;
                        ctx.beginPath();
                        ctx.arc(particleX, particleY, 3, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }

                // Draw Steel Tempest stacks
                if (this.steelTempestStacks > 0) {
                    ctx.fillStyle = '#00ffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`Q: ${this.steelTempestStacks}/2`, this.x, this.y - this.size - 10);
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to purple circle if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Add Yasuo's signature wind effects
                ctx.strokeStyle = '#00ffff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                ctx.stroke();

                // Draw Steel Tempest stacks
                if (this.steelTempestStacks > 0) {
                    ctx.fillStyle = '#00ffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`Q: ${this.steelTempestStacks}/2`, this.x, this.y - this.size - 10);
                }

                // Draw Ultimate status for fallback
                if (this.isUsingUltimate) {
                    ctx.fillStyle = '#ff00ff';
                    ctx.font = 'bold 14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('ULTIMATE!', this.x, this.y - this.size - 35);

                    // Draw ultimate aura
                    ctx.strokeStyle = 'rgba(255, 0, 255, 0.6)';
                    ctx.lineWidth = 4;
                    ctx.shadowColor = '#ff00ff';
                    ctx.shadowBlur = 20;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            }
        } else if (this.type.ability === 'hook_lightning') {
            // Draw Blitzcrank with image and mechanical effects
            if (blitzcrankImage.complete && blitzcrankImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size
                ctx.drawImage(blitzcrankImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Draw mechanical glow effect
                ctx.strokeStyle = '#00ccff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 8, 0, Math.PI * 2);
                ctx.stroke();

                // Add steam particles
                for (let i = 0; i < 4; i++) {
                    const angle = (Date.now() * 0.001 + i * Math.PI * 2 / 4) % (Math.PI * 2);
                    const particleX = this.x + Math.cos(angle) * (this.size + 10);
                    const particleY = this.y + Math.sin(angle) * (this.size + 10);
                    ctx.fillStyle = `rgba(0, 204, 255, ${0.4 + Math.random() * 0.3})`;
                    ctx.beginPath();
                    ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Draw ability cooldowns
                if (this.isThrowingHook) {
                    ctx.fillStyle = '#00ccff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Q: Hook', this.x, this.y - this.size - 10);
                }
                if (this.isUsingStaticField) {
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('R: Static Field', this.x, this.y - this.size - 25);
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to cyan circle if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Add Blitzcrank's signature mechanical effects
                ctx.strokeStyle = '#00ccff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 8, 0, Math.PI * 2);
                ctx.stroke();

                // Draw ability cooldowns
                if (this.isThrowingHook) {
                    ctx.fillStyle = '#00ccff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Q: Hook', this.x, this.y - this.size - 10);
                }
                if (this.isUsingStaticField) {
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('R: Static Field', this.x, this.y - this.size - 25);
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            }
        } else if (this.type.ability === 'elven_archery') {
            // Draw Legolas with image and elven archery effects
            if (legolasImage.complete && legolasImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size

                // Add blessing glow effect
                if (this.isBlessed) {
                    ctx.shadowColor = '#4169e1';
                    ctx.shadowBlur = 20;
                }

                ctx.drawImage(legolasImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Reset shadow
                ctx.shadowBlur = 0;

                // Draw elven grace aura
                ctx.strokeStyle = this.isBlessed ? '#4169e1' : '#00ffff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 6, 0, Math.PI * 2);
                ctx.stroke();

                // Draw Mirkwood Stance effect
                if (this.mirkwoodStance) {
                    ctx.strokeStyle = '#00ff00';
                    ctx.lineWidth = 3;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    // Draw stance indicator
                    ctx.fillStyle = '#00ff00';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('MIRKWOOD STANCE', this.x, this.y - this.size - 35);
                }

                // Draw blessing effect
                if (this.isBlessed) {
                    ctx.fillStyle = '#4169e1';
                    ctx.font = 'bold 14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('THRANDUIL\'S BLESSING', this.x, this.y - this.size - 50);
                }

                // Draw ability status
                if (this.isUsingSwiftShot) {
                    ctx.fillStyle = '#00ffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Swift Shot', this.x, this.y - this.size - 10);
                }

                // Draw swift shot cooldown indicator
                if (this.swiftShotTimer > 0) {
                    const cooldownProgress = this.swiftShotTimer / 3000; // 3 seconds max
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#00ffff';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to blue circle with elven effects if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Draw elven bow
                const bowLength = this.size * 1.5;
                ctx.strokeStyle = '#00ffff';
                ctx.lineWidth = 3;

                // Bow shape
                ctx.beginPath();
                ctx.arc(this.x, this.y, bowLength, -Math.PI * 0.3, Math.PI * 0.3);
                ctx.stroke();

                // Arrow
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x + Math.cos(0) * bowLength, this.y + Math.sin(0) * bowLength);
                ctx.stroke();

                // Draw stance indicator for fallback
                if (this.mirkwoodStance) {
                    ctx.fillStyle = '#00ff00';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STANCE', this.x, this.y - this.size - 25);
                }

                // Draw blessing indicator for fallback
                if (this.isBlessed) {
                    ctx.fillStyle = '#4169e1';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('BLESSED', this.x, this.y - this.size - 40);
                }
            }
        } else if (this.type.ability === 'axe_warrior') {
            // Draw Axe with image and warrior effects
            if (axeImage.complete && axeImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size

                // Add Culling Blade glow effect
                if (this.cullingBladeActive) {
                    ctx.shadowColor = '#ff0000';
                    ctx.shadowBlur = 20;
                }

                ctx.drawImage(axeImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Reset shadow
                ctx.shadowBlur = 0;

                // Draw warrior aura
                ctx.strokeStyle = this.cullingBladeActive ? '#ff0000' : '#8b0000';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 6, 0, Math.PI * 2);
                ctx.stroke();

                // Draw Counter Helix progress
                if (this.counterHelixHits > 0) {
                    const progress = this.counterHelixHits / 3;
                    ctx.strokeStyle = '#ff6600';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 10, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
                    ctx.stroke();

                    // Draw counter text
                    ctx.fillStyle = '#ff6600';
                    ctx.font = 'bold 14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${this.counterHelixHits}/3`, this.x, this.y - this.size - 25);
                }

                // Draw Culling Blade status
                if (this.cullingBladeActive && this.cullingBladeTarget) {
                    ctx.fillStyle = '#ff0000';
                    ctx.font = 'bold 16px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('CULLING BLADE READY!', this.x, this.y - this.size - 50);

                    // Draw target indicator
                    ctx.strokeStyle = '#ff0000';
                    ctx.lineWidth = 3;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.cullingBladeTarget.x, this.cullingBladeTarget.y);
                    ctx.stroke();
                    ctx.setLineDash([]);
                }

                // Draw Berserker's Call cooldown
                if (this.berserkerCallTimer > 0) {
                    const cooldownProgress = this.berserkerCallTimer / 7000; // 7 seconds max
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#ff6600';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                // Draw Berserker's Call range indicator when ability is ready
                if (this.berserkerCallTimer >= 7000 && !this.isUsingBerserkerCall) {
                    ctx.strokeStyle = 'rgba(255, 102, 0, 0.3)';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, 120, 0, Math.PI * 2); // 120 pixel range
                    ctx.stroke();
                    ctx.setLineDash([]);

                    // Add range text
                    ctx.fillStyle = 'rgba(255, 102, 0, 0.7)';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Berserker\'s Call Range', this.x, this.y - 140);
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to red circle with axe effects if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Draw axe symbol
                const axeLength = this.size * 1.5;
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 3;

                // Axe handle
                ctx.beginPath();
                ctx.moveTo(this.x, this.y - axeLength / 2);
                ctx.lineTo(this.x, this.y + axeLength / 2);
                ctx.stroke();

                // Axe blade
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.moveTo(this.x - axeLength / 2, this.y - axeLength / 3);
                ctx.lineTo(this.x + axeLength / 2, this.y);
                ctx.lineTo(this.x - axeLength / 2, this.y + axeLength / 3);
                ctx.closePath();
                ctx.fill();

                // Draw counter for fallback
                if (this.counterHelixHits > 0) {
                    ctx.fillStyle = '#ff6600';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${this.counterHelixHits}/3`, this.x, this.y - this.size - 25);
                }

                // Draw ultimate status for fallback
                if (this.cullingBladeActive) {
                    ctx.fillStyle = '#ff0000';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('ULTIMATE READY', this.x, this.y - this.size - 40);
                }

                // Draw Berserker's Call range indicator for fallback
                if (this.berserkerCallTimer >= 7000 && !this.isUsingBerserkerCall) {
                    ctx.strokeStyle = 'rgba(255, 102, 0, 0.3)';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, 120, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    ctx.fillStyle = 'rgba(255, 102, 0, 0.7)';
                    ctx.font = '10px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('BERSERKER RANGE', this.x, this.y - this.size - 60);
                }
            }
        } else if (this.type.ability === 'swift_scout') {
            // Draw Teemo with stealth effects
            if (teemoImage && teemoImage.complete && teemoImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size

                // Add stealth effect
                if (this.isStealthed) {
                    ctx.globalAlpha = 0.3; // Make Teemo semi-transparent when stealthed
                }

                ctx.drawImage(teemoImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Reset transparency
                ctx.globalAlpha = 1.0;

                // Draw scout aura
                ctx.strokeStyle = this.isStealthed ? '#90EE90' : '#228b22';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 6, 0, Math.PI * 2);
                ctx.stroke();

                // Draw stealth indicator
                if (this.isStealthed) {
                    ctx.fillStyle = '#90EE90';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STEALTH', this.x, this.y - this.size - 25);
                }

                // Draw ability cooldowns
                if (this.blindingDartTimer < 8000) {
                    const cooldownProgress = this.blindingDartTimer / 8000;
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#90EE90';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 10, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                if (this.moveQuickTimer < 12000) {
                    const cooldownProgress = this.moveQuickTimer / 12000;
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#4169e1';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                if (this.noxiousTrapTimer < 20000) {
                    const cooldownProgress = this.noxiousTrapTimer / 20000;
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#ff6600';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 20, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                // Draw Move Quick effect
                if (this.isUsingMoveQuick) {
                    ctx.fillStyle = 'rgba(105, 105, 255, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 8, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#4169e1';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('MOVE QUICK', this.x, this.y - this.size - 40);
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to green circle with Teemo effects if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Draw Teemo symbol (mushroom)
                const mushroomSize = this.size * 0.8;
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(this.x, this.y - mushroomSize / 2, mushroomSize / 2, 0, Math.PI * 2);
                ctx.fill();

                // Mushroom stem
                ctx.fillStyle = '#8b4513';
                ctx.beginPath();
                ctx.rect(this.x - mushroomSize / 4, this.y, mushroomSize / 2, mushroomSize / 2);
                ctx.fill();

                // Draw stealth indicator for fallback
                if (this.isStealthed) {
                    ctx.fillStyle = '#90EE90';
                    ctx.font = 'bold 10px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STEALTH', this.x, this.y - this.size - 20);
                }
            }
        } else if (this.type.ability === 'three_sword_style') {
            // Draw Zoro with image and three-sword style effects
            if (zoroImage.complete && zoroImage.naturalWidth > 0) {
                const imageSize = this.size * 3; // Make image 3x bigger than ball size

                // Add Santoryu mode glow effect
                if (this.santoryuMode) {
                    ctx.shadowColor = '#00ff00';
                    ctx.shadowBlur = 20;
                }

                ctx.drawImage(zoroImage, this.x - imageSize / 2, this.y - imageSize / 2, imageSize, imageSize);

                // Reset shadow
                ctx.shadowBlur = 0;

                // Draw three-sword aura
                ctx.strokeStyle = this.santoryuMode ? '#00ff00' : '#228b22';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + 6, 0, Math.PI * 2);
                ctx.stroke();

                // Draw sword energy effects
                if (this.santoryuMode) {
                    for (let i = 0; i < 3; i++) {
                        const angle = (Date.now() * 0.003 + i * Math.PI * 2 / 3) % (Math.PI * 2);
                        const swordX = this.x + Math.cos(angle) * (this.size + 12);
                        const swordY = this.y + Math.sin(angle) * (this.size + 12);

                        ctx.strokeStyle = '#ffffff';
                        ctx.lineWidth = 3;
                        ctx.shadowColor = '#00ff00';
                        ctx.shadowBlur = 10;
                        ctx.beginPath();
                        ctx.moveTo(swordX, swordY);
                        ctx.lineTo(swordX + Math.cos(angle) * 8, swordY + Math.sin(angle) * 8);
                        ctx.stroke();
                    }
                    ctx.shadowBlur = 0;
                }

                // Draw combo counter
                if (this.slashCombo > 0) {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${this.slashCombo}x Combo`, this.x, this.y - this.size - 35);
                }

                // Draw ability status
                if (this.isFlyingSlash) {
                    ctx.fillStyle = '#00ff00';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Flying Slash', this.x, this.y - this.size - 10);
                }

                if (this.isTeleporting) {
                    ctx.fillStyle = '#00ffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Teleporting...', this.x, this.y - this.size - 25);

                    // Draw targeting line to teleport target
                    if (this.teleportTarget) {
                        ctx.strokeStyle = 'rgba(0, 255, 255, 0.6)';
                        ctx.lineWidth = 2;
                        ctx.setLineDash([5, 5]);
                        ctx.beginPath();
                        ctx.moveTo(this.x, this.y);
                        ctx.lineTo(this.teleportTarget.x, this.teleportTarget.y);
                        ctx.stroke();
                        ctx.setLineDash([]);

                        // Draw target indicator
                        ctx.fillStyle = 'rgba(0, 255, 255, 0.3)';
                        ctx.beginPath();
                        ctx.arc(this.teleportTarget.x, this.teleportTarget.y, 15, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }

                // Draw teleport cooldown indicator
                if (this.teleportSlashTimer > 0) {
                    const cooldownProgress = this.teleportSlashTimer / (this.santoryuMode ? 4000 : 6000);
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#00ffff';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                if (this.santoryuMode) {
                    ctx.fillStyle = '#00ff00';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('SANTORYU MODE!', this.x, this.y - this.size - 50);
                }



                // Teleport flash effect
                if (this.teleportFlash) {
                    ctx.fillStyle = 'rgba(0, 255, 255, 0.3)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 20, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = 'rgba(0, 255, 255, 0.6)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 10, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Break free effect
                if (this.breakFreeEffect) {
                    const alpha = this.breakFreeTimer / 60;
                    ctx.fillStyle = `rgba(255, 255, 0, ${alpha * 0.8})`;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 25, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = `rgba(255, 255, 0, ${alpha})`;
                    ctx.font = 'bold 16px Arial';
                    ctx.textAlign = 'center';
                    ctx.shadowColor = '#ffffff';
                    ctx.shadowBlur = 10;
                    ctx.fillText('BREAK FREE!', this.x, this.y - this.size - 60);
                    ctx.shadowBlur = 0;
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            } else {
                // Fallback to green circle with sword effects if image not loaded
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Draw three sword lines
                const swordLength = this.size * 1.5;
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 3;

                // Three swords at different angles
                for (let i = 0; i < 3; i++) {
                    const angle = i * Math.PI * 2 / 3;
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.x + Math.cos(angle) * swordLength, this.y + Math.sin(angle) * swordLength);
                    ctx.stroke();
                }

                // Draw combo counter
                if (this.slashCombo > 0) {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(`${this.slashCombo}x`, this.x, this.y - this.size - 25);
                }

                // Draw ability status for fallback
                if (this.isTeleporting) {
                    ctx.fillStyle = '#00ffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Teleporting...', this.x, this.y - this.size - 40);

                    // Draw targeting line to teleport target
                    if (this.teleportTarget) {
                        ctx.strokeStyle = 'rgba(0, 255, 255, 0.6)';
                        ctx.lineWidth = 2;
                        ctx.setLineDash([5, 5]);
                        ctx.beginPath();
                        ctx.moveTo(this.x, this.y);
                        ctx.lineTo(this.teleportTarget.x, this.teleportTarget.y);
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }
                }

                // Teleport flash effect for fallback
                if (this.teleportFlash) {
                    ctx.fillStyle = 'rgba(0, 255, 255, 0.3)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 20, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = 'rgba(0, 255, 255, 0.6)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 10, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Break free effect for fallback
                if (this.breakFreeEffect) {
                    const alpha = this.breakFreeTimer / 60;
                    ctx.fillStyle = `rgba(255, 255, 0, ${alpha * 0.8})`;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 25, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = `rgba(255, 255, 0, ${alpha})`;
                    ctx.font = 'bold 16px Arial';
                    ctx.textAlign = 'center';
                    ctx.shadowColor = '#ffffff';
                    ctx.shadowBlur = 10;
                    ctx.fillText('BREAK FREE!', this.x, this.y - this.size - 60);
                    ctx.shadowBlur = 0;
                }

                // Draw teleport cooldown indicator for fallback
                if (this.teleportSlashTimer > 0) {
                    const cooldownProgress = this.teleportSlashTimer / (this.santoryuMode ? 4000 : 6000);
                    const cooldownAngle = cooldownProgress * Math.PI * 2;

                    ctx.strokeStyle = '#00ffff';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 15, -Math.PI / 2, -Math.PI / 2 + cooldownAngle);
                    ctx.stroke();
                }

                // Draw stun effect if stunned
                if (this.isStunned) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#ffff00';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);
                }
            }
        } else {
            // Draw other balls as solid colored circles
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw stun effect for all balls if stunned
        if (this.isStunned) {
            // Draw shadow effect if tornado lift effect is active
            if (this.tornadoLiftEffect && this.tornadoLiftEffect.shadowOffset > 0) {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
                ctx.beginPath();
                ctx.arc(this.x, this.y + this.tornadoLiftEffect.shadowOffset, this.size * 0.8, 0, Math.PI * 2);
                ctx.fill();
            }

            // Draw wind particles if tornado lift effect is active
            if (this.tornadoLiftEffect && this.tornadoLiftEffect.windParticles) {
                this.tornadoLiftEffect.windParticles.forEach(particle => {
                    const alpha = particle.life / 30; // Normalize to max life
                    ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.6})`;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    ctx.fill();
                });
            }

            ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffff00';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('STUNNED!', this.x, this.y - this.size - 20);

            // Add tornado lift effect status if active
            if (this.tornadoLiftEffect) {
                let statusText = '';
                if (this.tornadoLiftEffect.liftPhase === 0) {
                    statusText = 'LIFTED UP!';
                    ctx.fillStyle = '#00ffff';
                } else if (this.tornadoLiftEffect.liftPhase === 1) {
                    statusText = 'AT PEAK!';
                    ctx.fillStyle = '#ff00ff';
                } else if (this.tornadoLiftEffect.liftPhase === 2) {
                    statusText = 'FALLING!';
                    ctx.fillStyle = '#ff8800';
                }

                ctx.font = 'bold 12px Arial';
                ctx.fillText(statusText, this.x, this.y - this.size - 40);
            }
        }
    }

    shootArrow(shootRotation) {
        // Shoot arrow from the top point of the Arrow ball's image
        const imageSize = this.size * 3; // Same size as the image
        const topOffset = imageSize / 2; // Distance from center to top

        // Calculate the top point of the image based on the captured rotation
        const topX = this.x + Math.cos(shootRotation - Math.PI / 2) * topOffset;
        const topY = this.y + Math.sin(shootRotation - Math.PI / 2) * topOffset;

        // Spawn arrow slightly away from the top point to prevent immediate collision
        const spawnDistance = 10; // Small distance from the top point
        const spawnX = topX + Math.cos(shootRotation) * spawnDistance;
        const spawnY = topY + Math.sin(shootRotation) * spawnDistance;

        // Arrows should travel in the direction the top was facing when shot
        arrows.push(new Arrow(spawnX, spawnY, shootRotation));
        console.log('Arrow shot from top point in direction:', shootRotation, 'Total arrows:', arrows.length, 'Spawned at:', spawnX, spawnY);
    }

    throwRasengan(target) {
        // Safety check for Rasengan class
        if (typeof Rasengan !== 'function') {
            console.error('Rasengan class not found!');
            return;
        }

        // Find the direction to the target
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            try {
                // Create Rasengan projectile using the proper class
                const rasengan = new Rasengan(this.x, this.y, target.x, target.y, this);

                // Add to global rasengan array
                if (!window.rasengans) window.rasengans = [];
                window.rasengans.push(rasengan);

                // Play rasengan sound (only for real Naruto, not clones)
                playSound(sounds.naruto_rasengan);

            } catch (error) {
                console.error('Error creating Rasengan:', error);
            }
        }
    }

    throwHook(target) {
        // Safety check for Hook class
        if (typeof Hook !== 'function') {
            console.error('Hook class not found!');
            return;
        }

        // Create Hook projectile
        const hook = new Hook(this.x, this.y, target.x, target.y);

        // Add to global hooks array
        hooks.push(hook);

        // Play rocket grab sound
        playSound(sounds.blitzcrank_rocket_grab);

        console.log('Blitzcrank threw a hook at', target.type.name, '! Total hooks:', hooks.length);
        console.log('Hook created at:', this.x.toFixed(2), this.y.toFixed(2), 'targeting:', target.x.toFixed(2), target.y.toFixed(2));
        console.log('Hook object created:', hook);
        console.log('Global hooks array length after push:', hooks.length);
    }

    useStaticField() {
        // Safety check for StaticField class
        if (typeof StaticField !== 'function') {
            console.error('StaticField class not found!');
            return;
        }

        // Create StaticField at Blitzcrank's position
        const staticField = new StaticField(this.x, this.y);

        // Add to global staticFields array
        staticFields.push(staticField);

        // Play static field sound
        playSound(sounds.blitzcrank_static_field);

        console.log('Blitzcrank activated Static Field at', this.x, this.y, '! Total static fields:', staticFields.length);
    }

    performTeleportSlash(target) {
        // Safety check for TeleportSlash class
        if (typeof TeleportSlash !== 'function') {
            console.error('TeleportSlash class not found!');
            return;
        }

        // Calculate teleportation distance and direction
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Limit teleportation distance to prevent going off-screen
        const maxTeleportDistance = 150;
        const teleportDistance = Math.min(distance, maxTeleportDistance);

        // Calculate teleportation end point
        const endX = this.x + (dx / distance) * teleportDistance;
        const endY = this.y + (dy / distance) * teleportDistance;

        // Create teleport slash effect
        const teleportSlash = new TeleportSlash(this.x, this.y, endX, endY, this.santoryuMode ? 20 : 15);

        // Add to global teleportSlashes array
        if (!window.teleportSlashes) window.teleportSlashes = [];
        window.teleportSlashes.push(teleportSlash);

        // Play teleport slash sound
        playSound(sounds.zoro_teleport_slash);

        // Teleport Zoro to the end point
        this.x = endX;
        this.y = endY;

        // Add flash effect at teleport location
        this.teleportFlash = true;
        setTimeout(() => {
            this.teleportFlash = false;
        }, 200);

        // Deal damage to enemies along the teleportation path
        this.dealTeleportSlashDamage(teleportSlash);

        console.log('Zoro performed Teleport Slash! From:', this.x, this.y, 'To:', endX, endY);
    }

    dealTeleportSlashDamage(teleportSlash) {
        // Check all enemies for damage along the teleportation path
        for (let ball of balls) {
            if (ball !== this && ball.health > 0) {
                // Check if enemy is within the slash area
                if (teleportSlash.isPointInSlashArea(ball.x, ball.y)) {
                    // Deal damage (unless blinded)
                    const damage = teleportSlash.damage;
                    if (true) {
                        ball.health = Math.max(0, ball.health - damage);
                        console.log('Teleport Slash hit', ball.type.name, '! Damage:', damage, 'HP:', ball.health);
                    } else {
                        console.log('Teleport Slash hit', ball.type.name, 'but was blinded! No damage dealt.');
                    }

                    // Apply stun effect (unless blinded)
                    if (true) {
                        ball.isStunned = true;
                        ball.stunTimer = 500; // 0.5 seconds stun
                    }

                    // Mark enemy as hit by this teleport slash
                    teleportSlash.hitEnemies.push(ball);
                }
            }
        }
    }

    updateTornadoLiftEffect(deltaTime) {
        if (!this.tornadoLiftEffect) return;

        const effect = this.tornadoLiftEffect;
        effect.liftTimer += deltaTime;

        // 2-second stun duration divided into phases
        const totalStunTime = 2000; // 2 seconds in milliseconds
        const phase1Time = totalStunTime * 0.4; // 0.8 seconds - going up
        const phase2Time = totalStunTime * 0.2; // 0.4 seconds - at peak
        const phase3Time = totalStunTime * 0.4; // 0.8 seconds - coming down

        if (effect.liftTimer <= phase1Time) {
            // Phase 1: Going up
            effect.liftPhase = 0;
            const progress = effect.liftTimer / phase1Time;
            const liftHeight = effect.maxLift * progress;
            this.y = effect.startY - liftHeight;

            // Increase size as going up (wind effect)
            const sizeIncrease = progress * 0.3; // 30% size increase at peak
            this.size = effect.originalSize * (1 + sizeIncrease);

            // Update shadow offset
            effect.shadowOffset = liftHeight * 0.3;

            // Add wind particles around the lifted enemy
            if (Math.random() < 0.3) { // 30% chance each frame
                effect.windParticles = effect.windParticles || [];
                effect.windParticles.push({
                    x: this.x + (Math.random() - 0.5) * this.size * 2,
                    y: this.y + (Math.random() - 0.5) * this.size * 2,
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2,
                    life: 20,
                    size: Math.random() * 3 + 1
                });
            }

        } else if (effect.liftTimer <= phase1Time + phase2Time) {
            // Phase 2: At peak
            effect.liftPhase = 1;
            this.y = effect.startY - effect.maxLift;
            this.size = effect.originalSize * 1.3; // Maximum size
            effect.shadowOffset = effect.maxLift * 0.3;

            // Add swirling wind particles at peak
            if (Math.random() < 0.5) { // 50% chance each frame
                effect.windParticles = effect.windParticles || [];
                effect.windParticles.push({
                    x: this.x + (Math.random() - 0.5) * this.size * 3,
                    y: this.y + (Math.random() - 0.5) * this.size * 3,
                    vx: (Math.random() - 0.5) * 3,
                    vy: (Math.random() - 0.5) * 3,
                    life: 30,
                    size: Math.random() * 4 + 2
                });
            }

        } else if (effect.liftTimer <= totalStunTime) {
            // Phase 3: Coming down
            effect.liftPhase = 2;
            const progress = (effect.liftTimer - (phase1Time + phase2Time)) / phase3Time;
            const liftHeight = effect.maxLift * (1 - progress);
            this.y = effect.startY - liftHeight;

            // Decrease size as coming down
            const sizeDecrease = progress * 0.3;
            this.size = effect.originalSize * (1.3 - sizeDecrease);

            // Update shadow offset
            effect.shadowOffset = liftHeight * 0.3;

        } else {
            // Effect complete, reset
            this.y = effect.startY;
            this.size = effect.originalSize;
            effect.shadowOffset = 0;
            effect.windParticles = null;
        }

        // Update wind particles
        if (effect.windParticles) {
            effect.windParticles.forEach((particle, index) => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.life--;

                // Remove dead particles
                if (particle.life <= 0) {
                    effect.windParticles.splice(index, 1);
                }
            });
        }
    }

    // Yasuo's ultimate ability methods
    startUltimate(target) {
        if (this.type.ability !== 'wind_technique') return;

        this.isUsingUltimate = true;
        this.ultimateTimer = 0;
        this.ultimateTarget = target;
        this.ultimateSlashCount = 0;

        // Clear existing Steel Tempest stacks to prevent tornado during ultimate
        this.steelTempestStacks = 0;

        console.log('Yasuo activated Ultimate on', target.type.name, '! Stacks cleared!');
    }

    createUltimateSlash() {
        if (!this.ultimateTarget) return;

        // Teleport Yasuo to a random position around the enemy
        const teleportRadius = 60; // Distance from enemy
        const teleportAngle = Math.random() * Math.PI * 2; // Random angle

        const teleportX = this.ultimateTarget.x + Math.cos(teleportAngle) * teleportRadius;
        const teleportY = this.ultimateTarget.y + Math.sin(teleportAngle) * teleportRadius;

        // Ensure teleport position is within canvas bounds
        const clampedX = Math.max(this.size, Math.min(CANVAS_WIDTH - this.size, teleportX));
        const clampedY = Math.max(this.size, Math.min(CANVAS_HEIGHT - this.size, teleportY));

        // Teleport Yasuo
        this.x = clampedX;
        this.y = clampedY;

        // Create ultimate slash effect at the new position
        const slash = new YasuoUltimateSlashEffect(
            this.x, this.y,
            this.ultimateTarget.x, this.ultimateTarget.y,
            2.5
        );

        // Add to global array
        if (!window.yasuoUltimateSlashEffects) window.yasuoUltimateSlashEffects = [];
        window.yasuoUltimateSlashEffects.push(slash);

        // Deal damage to target
        this.ultimateTarget.health = Math.max(0, this.ultimateTarget.health - slash.damage);
        console.log('Ultimate Slash hit', this.ultimateTarget.type.name, '! Damage:', slash.damage, 'HP:', this.ultimateTarget.health);
    }



    endUltimate() {
        this.isUsingUltimate = false;
        this.ultimateTimer = 0;
        this.ultimateTarget = null;
        this.ultimateSlashCount = 0;

        console.log('Yasuo Ultimate ended! Total slashes:', this.ultimateSlashCount);
    }


}

// Collision detection
function checkCollisions() {
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            const ball1 = balls[i];
            const ball2 = balls[j];





            const dx = ball2.x - ball1.x;
            const dy = ball2.y - ball1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < ball1.size + ball2.size) {
                // Check if either ball is blinded - blinded balls cannot trigger collision effects
                const ball1Blinded = false;
                const ball2Blinded = false;

                // Collision response
                const angle = Math.atan2(dy, dx);
                const sin = Math.sin(angle);
                const cos = Math.cos(angle);

                // Rotate velocities
                const vx1 = ball1.vx * cos + ball1.vy * sin;
                const vy1 = ball1.vy * cos - ball1.vx * sin;
                const vx2 = ball2.vx * cos + ball2.vy * sin;
                const vy2 = ball2.vy * cos - ball2.vx * sin;

                // Elastic collision with enhanced direction change
                const finalVx1 = vx2 * 1.2; // Increase velocity for more dramatic bounces
                const finalVx2 = vx1 * 1.2;

                // Rotate back - prevent Legolas from being moved if in Mirkwood Stance
                if (!(ball1.type.ability === 'elven_archery' && ball1.mirkwoodStance)) {
                    ball1.vx = finalVx1 * cos - vy1 * sin;
                    ball1.vy = vy1 * cos + finalVx1 * sin;
                }
                if (!(ball2.type.ability === 'elven_archery' && ball2.mirkwoodStance)) {
                    ball2.vx = finalVx2 * cos - vy2 * sin;
                    ball2.vy = vy2 * cos + finalVx2 * sin;
                }

                // Separate balls - prevent Legolas from being moved if in Mirkwood Stance
                const overlap = (ball1.size + ball2.size - distance) / 2;
                if (!(ball1.type.ability === 'elven_archery' && ball1.mirkwoodStance)) {
                    ball1.x -= overlap * cos;
                    ball1.y -= overlap * sin;
                }
                if (!(ball2.type.ability === 'elven_archery' && ball2.mirkwoodStance)) {
                    ball2.x += overlap * cos;
                    ball2.y += overlap * sin;
                }

                // Check if Luffy deals damage while stretching
                if (ball1.type.ability === 'stretch' && ball1.isStretching && !ball1Blinded && !ball1.stretchHitTargets.includes(ball2)) {
                    ball2.health = Math.max(0, ball2.health - 10);
                    ball1.stretchHitTargets.push(ball2); // Mark enemy as hit for this stretch

                    // Play rubber stretch hit sound
                    playSound(sounds.luffy_rubber_stretch_hit);

                    console.log('Luffy hit ' + ball2.type.name + ' while stretching! Damage: 10, HP:', ball2.health);
                } else if (ball2.type.ability === 'stretch' && ball2.isStretching && !ball2Blinded && !ball2.stretchHitTargets.includes(ball1)) {
                    ball1.health = Math.max(0, ball1.health - 10);
                    ball2.stretchHitTargets.push(ball1); // Mark enemy as hit for this stretch

                    // Play rubber stretch hit sound
                    playSound(sounds.luffy_rubber_stretch_hit);

                    console.log('Luffy hit ' + ball1.type.name + ' while stretching! Damage: 10, HP:', ball1.health);
                }

                // Check if Naruto should create a clone on collision
                if (ball1.type.ability === 'shadow_clone' && ball1.shadowClones.length < ball1.maxClones && !ball1Blinded) {
                    // Naruto creates a clone when colliding
                    const clone = {
                        x: ball1.x + (Math.random() - 0.5) * 40,
                        y: ball1.y + (Math.random() - 0.5) * 40,
                        vx: (Math.random() - 0.5) * 4,
                        vy: (Math.random() - 0.5) * 4,
                        size: ball1.size * 0.8,
                        life: 8000, // Clone lasts 8 seconds
                        alpha: 0.7,
                        rasenganTimer: 0,
                        isThrowingRasengan: false
                    };

                    ball1.shadowClones.push(clone);

                    // Play shadow clone creation sound
                    playSound(sounds.naruto_shadow_clone);

                    console.log('Naruto created a shadow clone on collision! Total clones:', ball1.shadowClones.length);
                } else if (ball2.type.ability === 'shadow_clone' && ball2.shadowClones.length < ball2.maxClones && !ball2Blinded) {
                    // Naruto creates a clone when colliding
                    const clone = {
                        x: ball2.x + (Math.random() - 0.5) * 40,
                        y: ball2.y + (Math.random() - 0.5) * 40,
                        vx: (Math.random() - 0.5) * 4,
                        vy: (Math.random() - 0.5) * 4,
                        size: ball2.size * 0.8,
                        life: 8000, // Clone lasts 8 seconds
                        alpha: 0.7,
                        rasenganTimer: 0,
                        isThrowingRasengan: false
                    };

                    ball2.shadowClones.push(clone);

                    // Play shadow clone creation sound
                    playSound(sounds.naruto_shadow_clone);

                    console.log('Naruto created a shadow clone on collision! Total clones:', ball2.shadowClones.length);
                }

                // Check if Yasuo should gain Steel Tempest stacks on collision
                if (ball1.type.ability === 'wind_technique' && ball1.steelTempestStacks < 2 && !ball1.isUsingUltimate && !ball1Blinded) {
                    ball1.steelTempestStacks++;
                    console.log('Yasuo gained Steel Tempest stack! Stacks:', ball1.steelTempestStacks);

                    // If Yasuo has 2 stacks, wait 2 seconds then shoot tornado
                    if (ball1.steelTempestStacks === 2) {
                        console.log('Yasuo has 2 stacks! Tornado will launch in 2 seconds...');
                        setTimeout(() => {
                            if (ball1.steelTempestStacks === 2) { // Check if still has 2 stacks
                                shootTornado(ball1, ball2);
                                ball1.steelTempestStacks = 0; // Reset stacks
                                console.log('Yasuo unleashed tornado after 2 second delay! Stacks reset to 0');
                            }
                        }, 2000); // 2 second delay
                    }
                } else if (ball2.type.ability === 'wind_technique' && ball2.steelTempestStacks < 2 && !ball2.isUsingUltimate && !ball2Blinded) {
                    ball2.steelTempestStacks++;
                    console.log('Yasuo gained Steel Tempest stack! Stacks:', ball2.steelTempestStacks);

                    // If Yasuo has 2 stacks, wait 2 seconds then shoot tornado
                    if (ball2.steelTempestStacks === 2) {
                        console.log('Yasuo has 2 stacks! Tornado will launch in 2 seconds...');
                        setTimeout(() => {
                            if (ball2.steelTempestStacks === 2) { // Check if still has 2 stacks
                                shootTornado(ball2, ball1);
                                ball2.steelTempestStacks = 0; // Reset stacks
                                console.log('Yasuo unleashed tornado after 2 second delay! Stacks reset to 0');
                            }
                        }, 2000); // 2 second delay
                    }
                }

                // Collision detected - no damage dealt
                console.log('Collision between:', ball1.type.name, 'and', ball2.type.name);

                // Handle Axe's Counter Helix passive ability
                if (ball1.type.ability === 'axe_warrior' && !ball1Blinded) {
                    ball1.counterHelixHits++;
                    console.log('Axe collision hit:', ball1.counterHelixHits, '/3');

                    if (ball1.counterHelixHits >= 3) {
                        // Trigger Counter Helix - deal 10 damage to all nearby enemies
                        const counterHelixRadius = 80; // Damage radius

                        for (let ball of balls) {
                            if (ball !== ball1 && ball.health > 0) {
                                const dx = ball.x - ball1.x;
                                const dy = ball.y - ball1.y;
                                const distance = Math.sqrt(dx * dx + dy * dy);

                                if (distance <= counterHelixRadius) {
                                    ball.health = Math.max(0, ball.health - 10);
                                    console.log('Counter Helix hit', ball.type.name, '! Damage: 10, HP:', ball.health);
                                }
                            }
                        }

                        ball1.counterHelixHits = 0; // Reset counter
                        console.log('Axe\'s Counter Helix triggered!');

                        // Create Counter Helix visual effect
                        if (!window.counterHelixEffects) window.counterHelixEffects = [];
                        window.counterHelixEffects.push(new CounterHelixEffect(ball1.x, ball1.y));
                    }

                    // Handle Culling Blade ultimate - execute enemies with 25 HP or less
                    if (ball1.cullingBladeActive && ball1.cullingBladeTarget === ball2 && ball2.health <= 25 && !ball1Blinded) {
                        ball2.health = 0; // Execute!
                        ball1.cullingBladeActive = false;
                        ball1.cullingBladeTarget = null;
                        console.log('Axe executed', ball2.type.name, 'with Culling Blade!');

                        // Create blood effect at execution point
                        if (!window.bloodEffects) window.bloodEffects = [];
                        window.bloodEffects.push(new BloodEffect(ball2.x, ball2.y));
                    }
                } else if (ball2.type.ability === 'axe_warrior' && !ball2Blinded) {
                    ball2.counterHelixHits++;
                    console.log('Axe collision hit:', ball2.counterHelixHits, '/3');

                    if (ball2.counterHelixHits >= 3) {
                        // Trigger Counter Helix - deal 10 damage to all nearby enemies
                        const counterHelixRadius = 80; // Damage radius

                        for (let ball of balls) {
                            if (ball !== ball2 && ball.health > 0) {
                                const dx = ball.x - ball2.x;
                                const dy = ball.y - ball2.y;
                                const distance = Math.sqrt(dx * dx + dy * dy);

                                if (distance <= counterHelixRadius) {
                                    ball.health = Math.max(0, ball.health - 10);
                                    console.log('Counter Helix hit', ball.type.name, '! Damage: 10, HP:', ball.health);
                                }
                            }
                        }

                        ball2.counterHelixHits = 0; // Reset counter
                        console.log('Axe\'s Counter Helix triggered!');

                        // Create Counter Helix visual effect
                        if (!window.counterHelixEffects) window.counterHelixEffects = [];
                        window.counterHelixEffects.push(new CounterHelixEffect(ball2.x, ball2.y));
                    }



                    // Handle Culling Blade ultimate - execute enemies with 25 HP or less
                    if (ball2.cullingBladeActive && ball2.cullingBladeTarget === ball1 && ball1.health <= 25 && !ball2Blinded) {
                        ball1.health = 0; // Execute!
                        ball2.cullingBladeActive = false;
                        ball2.cullingBladeTarget = null;
                        console.log('Axe executed', ball1.type.name, 'with Culling Blade!');

                        // Create blood effect at execution point
                        if (!window.bloodEffects) window.bloodEffects = [];
                        window.bloodEffects.push(new BloodEffect(ball1.x, ball1.y));
                    }
                }


            }
        }
    }
}

// Rasengan collision detection
function checkRasenganCollisions() {
    if (!window.rasengans) {
        window.rasengans = [];
        return;
    }

    if (!Array.isArray(window.rasengans)) {
        console.error('window.rasengans is not an array:', window.rasengans);
        window.rasengans = [];
        return;
    }

    for (let i = window.rasengans.length - 1; i >= 0; i--) {
        const rasengan = window.rasengans[i];

        // Skip invalid Rasengan objects
        if (!rasengan || typeof rasengan.update !== 'function') {
            console.warn('Invalid Rasengan object found, removing:', rasengan);
            window.rasengans.splice(i, 1);
            continue;
        }

        let rasenganHit = false;

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is the owner of the Rasengan (don't hit yourself!)
            if (ball === rasengan.owner) {
                continue;
            }

            const dx = rasengan.x - ball.x;
            const dy = rasengan.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < rasengan.size + ball.size) {
                // Rasengan hit a ball - deal damage (unless blinded)
                if (true) {
                    ball.health = Math.max(0, ball.health - rasengan.damage);
                    console.log('Rasengan hit ' + ball.type.name + '! Damage:', rasengan.damage, ball.type.name + ' HP:', ball.health);
                } else {
                    console.log('Rasengan hit ' + ball.type.name + ' but was blinded! No damage dealt.');
                }

                // Mark that this Rasengan hit something
                rasenganHit = true;
                break;
            }
        }

        // Remove the Rasengan after hitting
        if (rasenganHit) {
            window.rasengans.splice(i, 1);
        }
    }
}

// Tornado collision detection
function checkTornadoCollisions() {
    if (!window.tornados) {
        window.tornados = [];
        return;
    }

    if (!Array.isArray(window.tornados)) {
        console.error('window.tornados is not an array:', window.tornados);
        window.tornados = [];
        return;
    }

    for (let i = window.tornados.length - 1; i >= 0; i--) {
        const tornado = window.tornados[i];

        // Skip invalid Tornado objects
        if (!tornado || typeof tornado.update !== 'function') {
            console.warn('Invalid Tornado object found, removing:', tornado);
            window.tornados.splice(i, 1);
            continue;
        }

        let tornadoHit = false;

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is Yasuo (don't hit yourself!)
            if (ball.type.ability === 'wind_technique') {
                continue;
            }

            // Skip if this tornado has already hit this enemy
            if (tornado.hitEnemies.includes(ball)) {
                continue;
            }

            const dx = tornado.x - ball.x;
            const dy = tornado.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);


            if (distance < tornado.size + ball.size) {
                // Tornado hit a ball - deal damage and stun (unless blinded)
                if (true) {
                    ball.health = Math.max(0, ball.health - tornado.damage);
                    console.log('Tornado hit ' + ball.type.name + '! Damage:', tornado.damage, ball.type.name + ' HP:', ball.health);
                } else {
                    console.log('Tornado hit ' + ball.type.name + ' but was blinded! No damage dealt.');
                }

                // Apply enhanced tornado stun effect - prevent if Legolas is in Mirkwood Stance or blinded
                if (!(ball.type.ability === 'elven_archery' && ball.mirkwoodStance)) {
                    ball.isStunned = true;
                    ball.stunTimer = tornado.stunDuration;

                    // Initialize tornado lift effect properties
                    ball.tornadoLiftEffect = {
                        startY: ball.y,
                        maxLift: 25, // Maximum height the enemy will be lifted
                        liftPhase: 0, // 0 = going up, 1 = at peak, 2 = coming down
                        liftTimer: 0,
                        originalSize: ball.size,
                        shadowOffset: 0
                    };
                } else {
                    // Legolas in Mirkwood Stance - only take damage, no stun or lift
                    console.log('Legolas resisted tornado stun due to Mirkwood Stance!');
                }

                console.log(ball.type.name + ' is stunned for 2 seconds with tornado lift effect! Stun timer set to:', ball.stunTimer);

                // Trigger Yasuo's ultimate if this is Yasuo's tornado
                const yasuo = balls.find(b => b.type.ability === 'wind_technique');
                if (yasuo && !yasuo.isUsingUltimate) {
                    // Play Yasuo ultimate sound
                    playSound(sounds.yasuo_ultimate);

                    yasuo.startUltimate(ball);
                }

                // Mark this enemy as hit by this tornado
                tornado.hitEnemies.push(ball);
                console.log('Tornado marked', ball.type.name, 'as hit. Total hit enemies:', tornado.hitEnemies.length);

                // Mark that this Tornado hit something
                tornadoHit = true;
            }
        }

        // Don't remove tornados after hitting - let them persist and hit multiple enemies
        // Only remove when life expires or they go off-screen
    }
}

// Hook collision detection
function checkHookCollisions() {
    for (let i = hooks.length - 1; i >= 0; i--) {
        const hook = hooks[i];

        // Skip invalid Hook objects
        if (!hook || typeof hook.update !== 'function') {
            console.warn('Invalid Hook object found, removing:', hook);
            hooks.splice(i, 1);
            continue;
        }

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is Blitzcrank (don't hit yourself!)
            if (ball.type.ability === 'hook_lightning') {
                continue;
            }

            const dx = hook.x - ball.x;
            const dy = hook.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < hook.size + ball.size && !hook.hasHit) {
                // Hook hit a ball - deal damage and pull (unless blinded)
                if (true) {
                    ball.health = Math.max(0, ball.health - hook.damage);
                    console.log('Hook hit ' + ball.type.name + '! Damage:', hook.damage, ball.type.name + ' HP:', ball.health);
                } else {
                    console.log('Hook hit ' + ball.type.name + ' but was blinded! No damage dealt.');
                }

                // Prevent hook from attaching to Legolas while in Mirkwood Stance
                if (!(ball.type.ability === 'elven_archery' && ball.mirkwoodStance)) {
                    // Mark hook as hit and attach to enemy
                    hook.hasHit = true;
                    hook.hookedEnemy = ball;

                    // Play rocket grab hit sound
                    playSound(sounds.blitzcrank_rocket_grab_hit);

                    console.log('Hook attached to', ball.type.name, 'at position:', ball.x.toFixed(2), ball.y.toFixed(2));
                    console.log('Will pull towards Blitzcrank at:', hook.blitzcrankX.toFixed(2), hook.blitzcrankY.toFixed(2));

                    // Stop hook movement
                    hook.vx = 0;
                    hook.vy = 0;

                    // Extend hook life to allow more pulling time
                    hook.life = Math.max(hook.life, 120); // At least 2 seconds of pulling
                } else {
                    // Legolas in Mirkwood Stance - hook bounces off
                    console.log('Hook bounced off Legolas due to Mirkwood Stance!');
                }
                break; // Only hook one enemy
            }
        }

        // Remove hook if life expired or if it has hit and pulled enemy for sufficient time
        if (hook.life <= 0 || (hook.hasHit && hook.hookedEnemy && hook.life <= 30)) {
            if (hook.hasHit && hook.hookedEnemy) {
                console.log('Hook removed after pulling', hook.hookedEnemy.type.name, 'for', (180 - hook.life), 'frames');
            } else {
                console.log('Hook removed - life expired or other reason');
            }
            hooks.splice(i, 1);
        }
    }
}

// Static Field collision detection
function checkStaticFieldCollisions() {
    for (let i = staticFields.length - 1; i >= 0; i--) {
        const staticField = staticFields[i];

        // Skip invalid StaticField objects
        if (!staticField || typeof staticField.update !== 'function') {
            console.warn('Invalid StaticField object found, removing:', staticField);
            staticFields.splice(i, 1);
            continue;
        }

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is Blitzcrank (don't hit yourself!)
            if (ball.type.ability === 'hook_lightning') {
                continue;
            }

            // Skip if this static field has already hit this enemy
            if (staticField.hitEnemies.includes(ball)) {
                continue;
            }

            const dx = staticField.x - ball.x;
            const dy = staticField.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < staticField.size + ball.size) {
                // Static Field hit a ball - deal damage (unless blinded)
                if (true) {
                    ball.health = Math.max(0, ball.health - staticField.damage);
                    console.log('Static Field hit ' + ball.type.name + '! Damage:', staticField.damage, ball.type.name + ' HP:', ball.health);

                    // Mark this enemy as hit by this static field
                    staticField.hitEnemies.push(ball);
                    console.log('Static Field marked', ball.type.name, 'as hit. Total hit enemies:', staticField.hitEnemies.length);
                } else {
                    console.log('Static Field hit ' + ball.type.name + ' but was blinded! No damage dealt.');
                }
            }
        }

        // Remove static field if life expired
        if (staticField.life <= 0) {
            staticFields.splice(i, 1);
            console.log('Static Field removed');
        }
    }
}

// Flying Slash collision detection
function checkFlyingSlashCollisions() {
    for (let i = flyingSlashes.length - 1; i >= 0; i--) {
        const flyingSlash = flyingSlashes[i];

        // Remove flying slash if it's out of bounds or expired
        if (flyingSlash.life <= 0 ||
            flyingSlash.x < -flyingSlash.size || flyingSlash.x > CANVAS_WIDTH + flyingSlash.size ||
            flyingSlash.y < -flyingSlash.size || flyingSlash.y > CANVAS_HEIGHT + flyingSlash.size) {
            flyingSlashes.splice(i, 1);
            continue;
        }

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is Zoro (don't hit yourself!)
            if (ball.type.ability === 'three_sword_style') {
                continue;
            }

            const dx = flyingSlash.x - ball.x;
            const dy = flyingSlash.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < flyingSlash.size + ball.size) {
                // Flying Slash hit a ball - deal damage
                const damage = flyingSlash.damage;

                // Apply damage with shield consideration for Yasuo
                if (ball.type.ability === 'wind_technique' && ball.isWindWallActive) {
                    console.log('Flying Slash blocked by Yasuo\'s Wind Wall!');
                } else {
                    ball.health = Math.max(0, ball.health - damage);
                    console.log(`Flying Slash hit ${ball.type.name}! Damage: ${damage}, HP: ${ball.health}`);
                }

                // Remove the flying slash after hit
                flyingSlashes.splice(i, 1);
                break;
            }
        }
    }
}

// Arrow collision detection
function checkArrowCollisions() {
    for (let i = arrows.length - 1; i >= 0; i--) {
        const arrow = arrows[i];
        for (let j = balls.length - 1; j >= 0; j--) {
            const ball = balls[j];

            // Skip collision check if this is the Arrow ball (don't hit yourself!)
            if (ball.type.name === 'Arrow') {
                continue;
            }

            const dx = arrow.x - ball.x;
            const dy = arrow.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < arrow.size + ball.size) {
                // Arrow hit a ball
                if (ball.type.name === 'Luffy') {
                    // Luffy takes damage from arrow (unless blinded)
                    if (true) {
                        ball.health = Math.max(0, ball.health - 1);
                        console.log('Arrow hit Luffy! Luffy HP:', ball.health);
                    } else {
                        console.log('Arrow hit Luffy but was blinded! No damage dealt.');
                    }

                    // Slow down Luffy by half its current speed
                    const currentSpeed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
                    if (currentSpeed > 0) {
                        const slowFactor = 0.5; // Reduce speed by half
                        ball.vx *= slowFactor;
                        ball.vy *= slowFactor;
                        console.log('Luffy slowed down! Speed reduced from', currentSpeed, 'to', currentSpeed * slowFactor);
                    }

                    // Give bonus arrow to Arrow ball
                    const arrowBall = balls.find(ball => ball.type.name === 'Arrow');
                    if (arrowBall) {
                        arrowBall.bonusArrows++;
                        console.log('Bonus arrow earned! Total bonus arrows:', arrowBall.bonusArrows);
                    }
                } else if (ball.type.name === 'Naruto') {
                    // Naruto takes damage from arrow (unless blinded)
                    if (true) {
                        ball.health = Math.max(0, ball.health - 1);
                        console.log('Arrow hit Naruto! Naruto HP:', ball.health);
                    } else {
                        console.log('Arrow hit Naruto but was blinded! No damage dealt.');
                    }

                    // Slow down Naruto by half its current speed
                    const currentSpeed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
                    if (currentSpeed > 0) {
                        const slowFactor = 0.5; // Reduce speed by half
                        ball.vx *= slowFactor;
                        ball.vy *= slowFactor;
                        console.log('Naruto slowed down! Speed reduced from', currentSpeed, 'to', currentSpeed * slowFactor);
                    }

                    // Give bonus arrow to Arrow ball
                    const arrowBall = balls.find(ball => ball.type.name === 'Arrow');
                    if (arrowBall) {
                        arrowBall.bonusArrows++;
                        console.log('Bonus arrow earned! Total bonus arrows:', arrowBall.bonusArrows);
                    }
                } else if (ball.type.name === 'Yasuo') {
                    // Yasuo takes damage from arrow (unless blinded)
                    if (true) {
                        ball.health = Math.max(0, ball.health - 1);
                        console.log('Arrow hit Yasuo! Damage: 1, Yasuo HP:', ball.health);
                    } else {
                        console.log('Arrow hit Yasuo but was blinded! No damage dealt.');
                    }

                    // Slow down Yasuo by half its current speed
                    const currentSpeed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
                    if (currentSpeed > 0) {
                        const slowFactor = 0.5; // Reduce speed by half
                        ball.vx *= slowFactor;
                        ball.vy *= slowFactor;
                        console.log('Yasuo slowed down! Speed reduced from', currentSpeed, 'to', currentSpeed * slowFactor);
                    }

                    // Give bonus arrow to Arrow ball
                    const arrowBall = balls.find(ball => ball.type.name === 'Arrow');
                    if (arrowBall) {
                        arrowBall.bonusArrows++;
                        console.log('Bonus arrow earned! Total bonus arrows:', arrowBall.bonusArrows);
                    }
                }
                // Remove the arrow
                arrows.splice(i, 1);
                break;
            }
        }
    }
}

// Blood Effect class for Axe's Culling Blade ultimate
class BloodEffect {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.life = 60; // 1 second at 60fps
        this.particles = [];
        this.splashRadius = 40;

        // Create blood particles
        for (let i = 0; i < 15; i++) {
            this.particles.push({
                x: x + (Math.random() - 0.5) * this.splashRadius,
                y: y + (Math.random() - 0.5) * this.splashRadius,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                size: Math.random() * 4 + 2,
                life: Math.random() * 30 + 30,
                maxLife: Math.random() * 30 + 30
            });
        }
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;

        // Update particles
        this.particles.forEach(particle => {
            particle.x += particle.vx * timeScale;
            particle.y += particle.vy * timeScale;
            particle.vx *= Math.pow(0.95, timeScale); // Slow down
            particle.vy *= Math.pow(0.95, timeScale);
            particle.life -= timeScale;
        });

        // Remove dead particles
        this.particles = this.particles.filter(particle => particle.life > 0);
    }

    draw() {
        // Draw blood splash
        ctx.save();

        // Main blood pool
        const alpha = this.life / 60;
        ctx.fillStyle = `rgba(139, 0, 0, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.splashRadius * (1 - alpha * 0.3), 0, Math.PI * 2);
        ctx.fill();

        // Blood particles
        this.particles.forEach(particle => {
            const particleAlpha = particle.life / particle.maxLife;
            ctx.fillStyle = `rgba(139, 0, 0, ${particleAlpha * 0.9})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size * particleAlpha, 0, Math.PI * 2);
            ctx.fill();
        });

        // Blood trail effect
        if (this.life > 30) {
            ctx.strokeStyle = `rgba(139, 0, 0, ${alpha * 0.6})`;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);

            // Create jagged blood trail
            let trailX = this.x;
            let trailY = this.y;
            for (let i = 0; i < 5; i++) {
                trailX += (Math.random() - 0.5) * 20;
                trailY += (Math.random() - 0.5) * 20;
                ctx.lineTo(trailX, trailY);
            }
            ctx.stroke();
        }

        ctx.restore();
    }
}

// Berserker's Call Range Effect class for Axe's Q ability
class BerserkerCallRangeEffect {
    constructor(x, y, success, targetDistance) {
        this.x = x;
        this.y = y;
        this.life = 30; // 0.5 seconds at 60fps
        this.maxLife = 30;
        this.success = success; // Whether the taunt succeeded
        this.targetDistance = targetDistance; // Distance to target
        this.range = 120; // Berserker's Call range
        this.pulseCount = 0;
        this.maxPulses = 3;
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;
        this.pulseCount = Math.floor((this.maxLife - this.life) / 10); // Pulse every 10 frames
    }

    draw() {
        ctx.save();

        const alpha = this.life / this.maxLife;
        const pulseAlpha = (this.pulseCount % 2 === 0) ? alpha : alpha * 0.5; // Pulsing effect

        // Draw range circle with different colors based on success
        if (this.success) {
            // Success: Green range indicator
            ctx.strokeStyle = `rgba(0, 255, 0, ${pulseAlpha * 0.8})`;
            ctx.fillStyle = `rgba(0, 255, 0, ${pulseAlpha * 0.2})`;
        } else {
            // Failure: Red range indicator
            ctx.strokeStyle = `rgba(255, 0, 0, ${pulseAlpha * 0.8})`;
            ctx.fillStyle = `rgba(255, 0, 0, ${pulseAlpha * 0.2})`;
        }

        ctx.lineWidth = 4;
        ctx.setLineDash([8, 4]);

        // Draw range circle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.range, 0, Math.PI * 2);
        ctx.stroke();

        // Fill range area with low opacity
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.range, 0, Math.PI * 2);
        ctx.fill();

        ctx.setLineDash([]);

        // Draw success/failure indicator
        const indicatorSize = 20;
        if (this.success) {
            // Green checkmark for success
            ctx.strokeStyle = `rgba(0, 255, 0, ${alpha})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.x - indicatorSize / 2, this.y);
            ctx.lineTo(this.x - indicatorSize / 4, this.y + indicatorSize / 2);
            ctx.lineTo(this.x + indicatorSize / 2, this.y - indicatorSize / 2);
            ctx.stroke();
        } else {
            // Red X for failure
            ctx.strokeStyle = `rgba(255, 0, 0, ${alpha})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.x - indicatorSize / 2, this.y - indicatorSize / 2);
            ctx.lineTo(this.x + indicatorSize / 2, this.y + indicatorSize / 2);
            ctx.moveTo(this.x + indicatorSize / 2, this.y - indicatorSize / 2);
            ctx.lineTo(this.x - indicatorSize / 2, this.y + indicatorSize / 2);
            ctx.stroke();
        }

        // Draw range text
        ctx.fillStyle = this.success ? `rgba(0, 255, 0, ${alpha})` : `rgba(255, 0, 0, ${alpha})`;
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';

        if (this.success) {
            ctx.fillText('TAUNT SUCCESS!', this.x, this.y - this.range - 30);
            ctx.fillText(`Range: ${this.targetDistance.toFixed(1)}px`, this.x, this.y - this.range - 15);
        } else {
            ctx.fillText('OUT OF RANGE!', this.x, this.y - this.range - 30);
            ctx.fillText(`Target: ${this.targetDistance.toFixed(1)}px`, this.x, this.y - this.range - 15);
        }

        ctx.restore();
    }
}

// Blinding Dart class for Teemo's Q ability
class BlindingDart {
    constructor(x, y, targetX, targetY) {
        this.x = x;
        this.y = y;
        this.size = 8;
        this.speed = 3;

        // Calculate direction to target
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        this.vx = (dx / distance) * this.speed;
        this.vy = (dy / distance) * this.speed;

        this.life = 120; // 2 seconds at 60fps
        this.hasHit = false;
        this.hitTarget = null;
    }

    update(timeScale = 1.0) {
        if (!this.hasHit) {
            this.x += this.vx * timeScale;
            this.y += this.vy * timeScale;
            this.life -= timeScale;
        }
    }

    draw() {
        if (!this.hasHit) {
            ctx.save();
            ctx.fillStyle = '#8B4513'; // Brown color for dart
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw dart tip
            ctx.fillStyle = '#654321';
            ctx.beginPath();
            ctx.arc(this.x + this.vx * 3, this.y + this.vy * 3, this.size * 0.6, 0, Math.PI * 2);
            ctx.fill();

            // Draw trail effect
            ctx.strokeStyle = '#8B4513';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.x - this.vx * 5, this.y - this.vy * 5);
            ctx.lineTo(this.x, this.y);
            ctx.stroke();

            ctx.restore();
        }
    }
}

// Noxious Trap class for Teemo's ultimate ability
class NoxiousTrap {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 15;
        this.isExploded = false;
        this.explosionTimer = 0;
        this.explosionDuration = 30; // 0.5 seconds explosion effect
        this.poisonParticles = [];
        this.triggerRadius = 25; // Radius to trigger explosion
    }

    update(timeScale = 1.0) {
        if (this.isExploded) {
            this.explosionTimer += timeScale;

            // Update poison particles
            this.poisonParticles.forEach((particle, index) => {
                particle.x += particle.vx * timeScale;
                particle.y += particle.vy * timeScale;
                particle.life -= timeScale;

                // Remove dead particles
                if (particle.life <= 0) {
                    this.poisonParticles.splice(index, 1);
                }
            });

            // Remove trap after explosion effect ends
            if (this.explosionTimer >= this.explosionDuration) {
                return false; // Remove this trap
            }
        } else {
            // Check if any ball is close enough to trigger explosion
            for (let ball of balls) {
                if (ball && ball.health > 0 && ball.type.ability !== 'swift_scout') {
                    const dx = ball.x - this.x;
                    const dy = ball.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance <= this.triggerRadius) {
                        this.explode();
                        break;
                    }
                }
            }
        }

        return true; // Keep this trap
    }

    explode() {
        this.isExploded = true;
        this.explosionTimer = 0;

        // Create poison particles
        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20;
            const speed = 2 + Math.random() * 3;
            this.poisonParticles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 60 + Math.random() * 30,
                maxLife: 60 + Math.random() * 30,
                size: 3 + Math.random() * 3
            });
        }

        // Deal damage to nearby enemies
        for (let ball of balls) {
            if (ball && ball.health > 0) {
                const dx = ball.x - this.x;
                const dy = ball.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance <= this.triggerRadius) {
                    ball.health -= 15; // 15 damage from explosion
                    console.log('Noxious Trap exploded! Dealt 15 damage to', ball.type.name);

                    // Apply poison effect (damage over time)
                    if (!ball.poisonTimer) ball.poisonTimer = 0;
                    ball.poisonTimer = 3000; // 3 seconds of poison
                    ball.poisonDamage = 2; // 2 damage per second
                }
            }
        }

        console.log('Noxious Trap exploded at', this.x.toFixed(1), this.y.toFixed(1));
    }

    draw() {
        if (this.isExploded) {
            // Draw explosion effect
            const alpha = 1 - (this.explosionTimer / this.explosionDuration);

            // Draw explosion circle
            ctx.save();
            ctx.fillStyle = `rgba(255, 165, 0, ${alpha * 0.6})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.triggerRadius * (1 + alpha), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Draw poison particles
            this.poisonParticles.forEach(particle => {
                const particleAlpha = particle.life / particle.maxLife;
                ctx.save();
                ctx.fillStyle = `rgba(0, 255, 0, ${particleAlpha * 0.8})`;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
        } else {
            // Draw visible mushroom trap
            ctx.save();
            ctx.fillStyle = 'rgba(139, 69, 19, 0.8)'; // Brown mushroom color
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw mushroom cap
            ctx.fillStyle = 'rgba(160, 82, 45, 0.9)';
            ctx.beginPath();
            ctx.arc(this.x, this.y - 3, this.size * 0.8, 0, Math.PI * 2);
            ctx.fill();

            // Draw mushroom spots
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.beginPath();
            ctx.arc(this.x - 2, this.y - 4, 1.5, 0, Math.PI * 2);
            ctx.arc(this.x + 2, this.y - 2, 1, 0, Math.PI * 2);
            ctx.arc(this.x, this.y - 6, 1, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }
}

// Counter Helix Effect class for Axe's passive ability
class CounterHelixEffect {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.life = 45; // 0.75 seconds at 60fps
        this.rotation = 0;
        this.slashCount = 8; // Number of slashes
        this.slashes = [];

        // Create individual slashes
        for (let i = 0; i < this.slashCount; i++) {
            const angle = (i / this.slashCount) * Math.PI * 2;
            this.slashes.push({
                angle: angle,
                length: 60 + Math.random() * 20,
                width: 8 + Math.random() * 4,
                intensity: 1,
                life: 45
            });
        }
    }

    update(timeScale = 1.0) {
        this.life -= timeScale;
        this.rotation += 0.3 * timeScale; // Rotate the effect

        // Update slashes
        this.slashes.forEach(slash => {
            slash.life -= timeScale;
            slash.intensity = slash.life / 45;
        });

        // Remove dead slashes
        this.slashes = this.slashes.filter(slash => slash.life > 0);
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Draw each slash
        this.slashes.forEach(slash => {
            const alpha = slash.intensity;
            const gradient = ctx.createLinearGradient(
                -slash.length / 2, 0,
                slash.length / 2, 0
            );
            gradient.addColorStop(0, `rgba(255, 100, 0, ${alpha * 0.8})`);
            gradient.addColorStop(0.5, `rgba(255, 165, 0, ${alpha})`);
            gradient.addColorStop(1, `rgba(255, 100, 0, ${alpha * 0.8})`);

            ctx.strokeStyle = gradient;
            ctx.lineWidth = slash.width * alpha;
            ctx.lineCap = 'round';

            // Draw curved slash
            ctx.beginPath();
            ctx.moveTo(-slash.length / 2, -slash.width / 4);
            ctx.quadraticCurveTo(0, -slash.width / 2, slash.length / 2, -slash.width / 4);
            ctx.quadraticCurveTo(0, 0, slash.length / 2, slash.width / 4);
            ctx.quadraticCurveTo(0, slash.width / 2, -slash.length / 2, slash.width / 4);
            ctx.closePath();
            ctx.stroke();

            // Add glow effect
            ctx.shadowColor = '#ff6600';
            ctx.shadowBlur = 10 * alpha;
            ctx.stroke();
            ctx.shadowBlur = 0;
        });

        // Draw central energy burst
        const burstAlpha = this.life / 45;
        ctx.fillStyle = `rgba(255, 100, 0, ${burstAlpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(0, 0, 15 * burstAlpha, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// Blinding Dart collision detection
function checkBlindingDartCollisions() {
    for (let i = blindingDarts.length - 1; i >= 0; i--) {
        const dart = blindingDarts[i];
        if (dart.hasHit) continue;

        for (let j = balls.length - 1; j >= 0; j--) {
            const ball = balls[j];

            // Skip collision check if this is Teemo (don't hit yourself!)
            if (ball.type.ability === 'swift_scout') {
                continue;
            }

            const dx = dart.x - ball.x;
            const dy = dart.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < dart.size + ball.size) {
                // Blinding Dart hit a ball - apply damage over time
                dart.hasHit = true;
                dart.hitTarget = ball;

                // Apply poison damage over time (3 damage per second for 3 seconds)
                // Refresh poison timer and damage on each hit
                ball.poisonTimer = 3000; // 3 seconds
                ball.poisonDamage = 3; // 3 damage per second
                console.log('Blinding Dart hit', ball.type.name, '! Poison refreshed for 3 seconds');

                // Remove the dart
                blindingDarts.splice(i, 1);
                break;
            }
        }
    }
}

// Elven Arrow collision detection
function checkElvenArrowCollisions() {
    if (!window.elvenArrows) {
        window.elvenArrows = [];
        return;
    }

    if (!Array.isArray(window.elvenArrows)) {
        console.error('window.elvenArrows is not an array:', window.elvenArrows);
        window.elvenArrows = [];
        return;
    }

    for (let i = window.elvenArrows.length - 1; i >= 0; i--) {
        const elvenArrow = window.elvenArrows[i];

        // Skip invalid ElvenArrow objects
        if (!elvenArrow || typeof elvenArrow.update !== 'function') {
            console.warn('Invalid ElvenArrow object found, removing:', elvenArrow);
            window.elvenArrows.splice(i, 1);
            continue;
        }

        let elvenArrowHit = false;

        // Check collision with all balls
        for (let j = 0; j < balls.length; j++) {
            const ball = balls[j];

            // Skip collision check if this is Legolas (don't hit yourself!)
            if (ball.type.ability === 'elven_archery') {
                continue;
            }

            const dx = elvenArrow.x - ball.x;
            const dy = elvenArrow.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < elvenArrow.size + ball.size) {
                // Elven Arrow hit a ball - deal damage (unless blinded)
                if (true) {
                    ball.health = Math.max(0, ball.health - elvenArrow.damage);

                    // Play arrow hit sound
                    playRandomSound(sounds.arrow_hit);

                    console.log('Elven Arrow hit ' + ball.type.name + '! Damage:', elvenArrow.damage, ball.type.name + ' HP:', ball.health);
                } else {
                    console.log('Elven Arrow hit ' + ball.type.name + ' but was blinded! No damage dealt.');
                }

                // Mark that this Elven Arrow hit something
                elvenArrowHit = true;
                break;
            }
        }

        // Remove the elven arrow after hit or when life expires
        if (elvenArrowHit || elvenArrow.life <= 0) {
            window.elvenArrows.splice(i, 1);
        }
    }
}

// Game loop
function gameLoop(currentTime) {
    if (!isPaused && gameStarted) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        // Calculate timeScale based on target 60 FPS
        // Cap deltaTime to avoid huge jumps (max 100ms)
        const cappedDeltaTime = Math.min(deltaTime, 100);
        const timeScale = cappedDeltaTime / (1000 / 60);

        // Update FPS counter (internal only, UI removed)
        frameCount++;
        if (frameCount % 60 === 0) {
            fps = Math.round(1000 / (deltaTime * 60));
        }

        // Clear canvas with white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Update and draw balls
        balls.forEach(ball => {
            ball.update(cappedDeltaTime, timeScale);
            ball.draw();
        });

        // Check collisions
        checkCollisions();

        // Update and draw arrows
        arrows = arrows.filter(arrow => arrow.life > 0);

        arrows.forEach(arrow => {
            arrow.update(timeScale);
            arrow.draw();
        });

        // Check arrow collisions with balls
        checkArrowCollisions();

        // Update and draw Blinding Darts
        blindingDarts = blindingDarts.filter(dart => dart.life > 0);
        blindingDarts.forEach(dart => {
            dart.update(timeScale);
            dart.draw();
        });

        // Check blinding dart collisions with balls
        checkBlindingDartCollisions();

        // Update and draw Elven Arrows
        if (!window.elvenArrows) {
            window.elvenArrows = [];
        }

        if (window.elvenArrows && Array.isArray(window.elvenArrows)) {
            // Filter out invalid ElvenArrow objects and those with no life
            window.elvenArrows = window.elvenArrows.filter(elvenArrow =>
                elvenArrow &&
                typeof elvenArrow.update === 'function' &&
                typeof elvenArrow.draw === 'function' &&
                elvenArrow.life > 0
            );

            window.elvenArrows.forEach(elvenArrow => {
                try {
                    elvenArrow.update(timeScale);
                    elvenArrow.draw();
                } catch (error) {
                    console.error('Error updating/drawing ElvenArrow:', error, elvenArrow);
                    // Remove corrupted ElvenArrow
                    const index = window.elvenArrows.indexOf(elvenArrow);
                    if (index > -1) {
                        window.elvenArrows.splice(index, 1);
                    }
                }
            });
        }

        // Check Elven Arrow collisions with balls
        checkElvenArrowCollisions();

        // Update and draw Noxious Traps
        if (!window.noxiousTraps) {
            window.noxiousTraps = [];
        }

        if (window.noxiousTraps && Array.isArray(window.noxiousTraps)) {
            // Filter out invalid NoxiousTrap objects and those that should be removed
            window.noxiousTraps = window.noxiousTraps.filter(trap =>
                trap &&
                typeof trap.update === 'function' &&
                typeof trap.draw === 'function' &&
                trap.update(timeScale) // Update returns false when trap should be removed
            );

            window.noxiousTraps.forEach(trap => {
                try {
                    trap.draw();
                } catch (error) {
                    console.error('Error drawing NoxiousTrap:', error, trap);
                }
            });
        }

        // Update and draw Rasengans
        if (!window.rasengans) {
            window.rasengans = [];
        }

        if (window.rasengans && Array.isArray(window.rasengans)) {
            // Filter out invalid Rasengan objects and those with no life
            window.rasengans = window.rasengans.filter(rasengan =>
                rasengan &&
                typeof rasengan.update === 'function' &&
                typeof rasengan.draw === 'function' &&
                rasengan.life > 0
            );

            window.rasengans.forEach(rasengan => {
                try {
                    rasengan.update(timeScale);
                    rasengan.draw();
                } catch (error) {
                    console.error('Error updating/drawing Rasengan:', error, rasengan);
                    // Remove corrupted Rasengan
                    const index = window.rasengans.indexOf(rasengan);
                    if (index > -1) {
                        window.rasengans.splice(index, 1);
                    }
                }
            });
        }

        // Check Rasengan collisions with balls
        checkRasenganCollisions();

        // Update and draw Tornados
        if (!window.tornados) {
            window.tornados = [];
        }

        if (window.tornados && Array.isArray(window.tornados)) {
            // Filter out expired tornados
            window.tornados = window.tornados.filter(tornado => tornado.life > 0);

            window.tornados.forEach(tornado => {
                try {
                    tornado.update(timeScale);
                    tornado.draw();
                } catch (error) {
                    console.error('Error updating/drawing Tornado:', error, tornado);
                    // Remove corrupted Tornado
                    const index = window.tornados.indexOf(tornado);
                    if (index > -1) {
                        window.tornados.splice(index, 1);
                    }
                }
            });
        }

        // Check Tornado collisions with balls
        checkTornadoCollisions();

        // Update and draw Hooks
        hooks = hooks.filter(hook => hook.life > 0);

        hooks.forEach(hook => {
            try {
                hook.update(timeScale);
                hook.draw();
            } catch (error) {
                console.error('Error updating/drawing Hook:', error, hook);
            }
        });

        // Check Hook collisions with balls
        checkHookCollisions();

        // Update and draw Static Fields
        staticFields = staticFields.filter(staticField => staticField.life > 0);
        staticFields.forEach(staticField => {
            try {
                staticField.update(timeScale);
                staticField.draw();
            } catch (error) {
                console.error('Error updating/drawing StaticField:', error, staticField);
            }
        });

        // Check Static Field collisions with balls
        checkStaticFieldCollisions();

        // Update and draw Flying Slashes
        flyingSlashes = flyingSlashes.filter(flyingSlash => flyingSlash.life > 0);
        flyingSlashes.forEach(flyingSlash => {
            try {
                flyingSlash.update(timeScale);
                flyingSlash.draw();
            } catch (error) {
                console.error('Error updating/drawing FlyingSlash:', error, flyingSlash);
            }
        });

        // Check Flying Slash collisions with balls
        checkFlyingSlashCollisions();

        // Update and draw Teleport Slashes
        if (!window.teleportSlashes) {
            window.teleportSlashes = [];
        }

        window.teleportSlashes = window.teleportSlashes.filter(teleportSlash => teleportSlash.life > 0);
        window.teleportSlashes.forEach(teleportSlash => {
            try {
                teleportSlash.update(timeScale);
                teleportSlash.draw();
            } catch (error) {
                console.error('Error updating/drawing TeleportSlash:', error, teleportSlash);
            }
        });

        // Update and draw Yasuo's Ultimate Slashes
        if (!window.yasuoUltimateSlashes) {
            window.yasuoUltimateSlashes = [];
        }

        window.yasuoUltimateSlashes = window.yasuoUltimateSlashes.filter(slash => slash.life > 0);
        window.yasuoUltimateSlashes.forEach(slash => {
            try {
                slash.update(timeScale);
                slash.draw();
            } catch (error) {
                console.error('Error updating/drawing YasuoUltimateSlash:', error, slash);
            }
        });

        // Update and draw Yasuo's Ultimate Slash Effects
        if (!window.yasuoUltimateSlashEffects) {
            window.yasuoUltimateSlashEffects = [];
        }

        window.yasuoUltimateSlashEffects = window.yasuoUltimateSlashEffects.filter(effect => effect.life > 0);
        window.yasuoUltimateSlashEffects.forEach(effect => {
            try {
                effect.update(timeScale);
                effect.draw();
            } catch (error) {
                console.error('Error updating/drawing YasuoUltimateSlashEffect:', error, effect);
            }
        });

        // Update and draw Blood Effects (Axe's Culling Blade)
        if (!window.bloodEffects) {
            window.bloodEffects = [];
        }

        window.bloodEffects = window.bloodEffects.filter(effect => effect.life > 0);
        window.bloodEffects.forEach(effect => {
            try {
                effect.update(timeScale);
                effect.draw();
            } catch (error) {
                console.error('Error updating/drawing BloodEffect:', error, effect);
            }
        });

        // Update and draw Counter Helix Effects (Axe's passive)
        if (!window.counterHelixEffects) {
            window.counterHelixEffects = [];
        }

        window.counterHelixEffects = window.counterHelixEffects.filter(effect => effect.life > 0);
        window.counterHelixEffects.forEach(effect => {
            try {
                effect.update(timeScale);
                effect.draw();
            } catch (error) {
                console.error('Error updating/drawing CounterHelixEffect:', error, effect);
            }
        });

        // Update and draw Berserker's Call Range Effects (Axe's Q ability)
        if (!window.berserkerCallRangeEffects) {
            window.berserkerCallRangeEffects = [];
        }

        window.berserkerCallRangeEffects = window.berserkerCallRangeEffects.filter(effect => effect.life > 0);
        window.berserkerCallRangeEffects.forEach(effect => {
            try {
                effect.update(timeScale);
                effect.draw();
            } catch (error) {
                console.error('Error updating/drawing BerserkerCallRangeEffect:', error, effect);
            }
        });

        // Remove destroyed balls (0 HP)
        balls = balls.filter(ball => ball.health > 0);

        // Check if game is over (all balls destroyed)
        if (balls.length === 0) {
            drawGameOver();
        }



        // Update HP UI
        updateHPUI();
    }

    requestAnimationFrame(gameLoop);
}

// Draw game over screen
function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.fillStyle = 'white';
    ctx.font = '48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 50);

    ctx.font = '24px Arial';
    ctx.fillText('All balls destroyed!', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
    ctx.fillText('Press C to return to character selection', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 50);
}

// Update HP UI
function updateHPUI() {
    if (!gameStarted) return; // Don't update if game hasn't started

    // Iterate through all possible player slots (usually 0 and 1)
    for (let i = 0; i < selectedCharacters.length; i++) {
        const hpFill = document.getElementById(`hp${i}`);
        const hpTextElement = document.getElementById(`hpText${i}`);

        if (!hpFill || !hpTextElement) continue;

        // Find the ball for this player index
        const ball = balls.find(b => b.playerIndex === i);

        if (ball) {
            // Ball is alive
            const healthPercentage = Math.max(0, ball.health / ball.maxHealth);
            const hpText = Math.max(0, Math.round(ball.health));

            hpFill.style.width = `${healthPercentage * 100}%`;
            hpTextElement.textContent = hpText;

            // Update HP bar color based on health
            let barColor;
            if (healthPercentage > 0.6) {
                barColor = '#00ff00'; // Green
            } else if (healthPercentage > 0.3) {
                barColor = '#ffff00'; // Yellow
            } else {
                barColor = '#ff0000'; // Red
            }
            hpFill.style.background = barColor;
        } else {
            // Ball is dead or not found - set HP to 0
            hpFill.style.width = '0%';
            hpTextElement.textContent = '0';
            hpFill.style.background = '#ff0000'; // Red for dead
        }
    }
}

// Character selection state
let selectedCharacters = [];
let gameStarted = false;

// Global arrays for Blitzcrank's abilities
let hooks = [];
let staticFields = [];

// Global arrays for Zoro's abilities
let flyingSlashes = [];
let teleportSlashes = [];

// Global arrays for Yasuo's ultimate abilities
let yasuoUltimateSlashes = [];
let yasuoUltimateSlashEffects = [];

// Debug function to track selectedCharacters changes
function debugSelectedCharacters(action, newValue) {
    console.log(`🔍 selectedCharacters ${action}:`, newValue);
    console.log('🔍 Current selectedCharacters array:', [...selectedCharacters]);
}

// Function to shoot tornado when Yasuo has 2 Steel Tempest stacks
function shootTornado(yasuo, target) {
    // Prevent tornado from launching if Yasuo is using ultimate
    if (yasuo.isUsingUltimate) {
        console.log('Yasuo is using ultimate - tornado launch blocked!');
        return;
    }

    // Calculate direction from Yasuo to target
    const dx = target.x - yasuo.x;
    const dy = target.y - yasuo.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Spawn tornado 30 pixels away from Yasuo in the direction of the target
    const spawnDistance = 30;
    const spawnX = yasuo.x + (dx / distance) * spawnDistance;
    const spawnY = yasuo.y + (dy / distance) * spawnDistance;

    // Create tornado projectile from spawn position
    const tornado = new Tornado(spawnX, spawnY, target.x, target.y);

    // Add to global tornado array
    if (!window.tornados) window.tornados = [];
    window.tornados.push(tornado);

    // Play Steel Tempest sound
    playSound(sounds.yasuo_steel_tempest);

    console.log('Yasuo unleashed tornado at', target.type.name, '! Spawned at:', spawnX, spawnY);
}

// Helper function to apply damage with Yasuo's shield consideration
function applyDamageWithShield(ball, damage) {
    if (ball.type.ability === 'wind_technique' && ball.passiveShield > 0) {
        console.log(`Yasuo shield active! Shield: ${ball.passiveShield}, Incoming damage: ${damage}`);

        // Yasuo's shield absorbs damage first
        if (ball.passiveShield >= damage) {
            ball.passiveShield -= damage;
            console.log('Yasuo shield absorbed ALL damage! Shield remaining:', ball.passiveShield);
            return 0; // No damage to health
        } else {
            const remainingDamage = damage - ball.passiveShield;
            ball.passiveShield = 0;
            console.log('Yasuo shield broken! Remaining damage to health:', remainingDamage);
            return remainingDamage;
        }
    } else {
        console.log(`No shield protection. Full damage: ${damage}`);
        return damage; // No shield, full damage
    }
}

// Character selection functions
function selectCharacter(characterName) {
    console.log('selectCharacter called with:', characterName);
    const card = document.querySelector(`[data-character="${characterName}"]`);

    if (!card) {
        console.error('Character card not found for:', characterName);
        return;
    }

    console.log('Character card found:', card);
    console.log('Current selected characters:', selectedCharacters);
    console.log('🔍 Checking if', characterName, 'is in selectedCharacters:', selectedCharacters.includes(characterName));
    console.log('🔍 selectedCharacters type:', typeof selectedCharacters, 'Array.isArray:', Array.isArray(selectedCharacters));

    if (selectedCharacters.includes(characterName)) {
        // Deselect character
        debugSelectedCharacters('before deselection', selectedCharacters);
        selectedCharacters = selectedCharacters.filter(char => char !== characterName);
        debugSelectedCharacters('after deselection', selectedCharacters);

        card.classList.remove('selected');
        // Remove inline styles
        card.style.borderColor = '';
        card.style.backgroundColor = '';
        card.style.boxShadow = '';
        console.log('Character deselected:', characterName);
        console.log('Card classes after deselection:', card.className);
    } else if (selectedCharacters.length < 2) {
        // Select character
        debugSelectedCharacters('before selection', selectedCharacters);
        selectedCharacters.push(characterName);
        debugSelectedCharacters('after selection', selectedCharacters);

        card.classList.add('selected');
        // Also add inline styles to make selection very obvious
        card.style.borderColor = '#00ff00';
        card.style.backgroundColor = 'rgba(0, 255, 0, 0.3)';
        card.style.boxShadow = '0 10px 25px rgba(0, 255, 0, 0.3)';
        console.log('Character selected:', characterName);
        console.log('Card classes after selection:', card.className);
    } else {
        console.log('Cannot select more characters, limit is 2');
    }

    console.log('Updated selected characters:', selectedCharacters);
    updateSelectedList();
    updateStartButton();
}

function updateSelectedList() {
    console.log('updateSelectedList called');
    const selectedList = document.getElementById('selectedList');
    console.log('selectedList element:', selectedList);

    if (!selectedList) {
        console.error('selectedList element not found!');
        return;
    }

    if (selectedCharacters.length === 0) {
        selectedList.textContent = 'None selected';
        selectedList.style.color = '#b8c6db';
        console.log('Updated selected list to: None selected');
    } else {
        const text = selectedCharacters.join(' vs ');
        selectedList.textContent = text;
        selectedList.style.color = '#00ff00'; // Make it green when characters are selected
        console.log('Updated selected list to:', text);
    }
}

function updateStartButton() {
    console.log('updateStartButton called');
    const startButton = document.getElementById('startBattle');
    console.log('startButton element:', startButton);

    if (!startButton) {
        console.error('startBattle button not found!');
        return;
    }

    const shouldEnable = selectedCharacters.length === 2;
    startButton.disabled = !shouldEnable;
    console.log('Start button disabled:', !shouldEnable, 'Selected characters:', selectedCharacters.length);
}

function startBattle() {
    if (selectedCharacters.length !== 2) return;

    // Hide character selection
    document.getElementById('characterSelect').style.display = 'none';

    // Show game UI
    document.getElementById('gameUI').style.display = 'block';

    // Start the game with selected characters (HP is now handled by VS panel)
    startGameWithCharacters(selectedCharacters);
}

function createDynamicHPUI(characters) {
    const hpUI = document.getElementById('dynamicHpUI');
    hpUI.innerHTML = ''; // Clear existing HP bars

    const characterColors = {
        'Arrow': '#ff0000',
        'Luffy': '#0066ff',
        'Naruto': '#ff6600',
        'Yasuo': '#800080',
        'Blitzcrank': '#00ccff',
        'Zoro': '#228b22',
        'Legolas': '#4169e1',
        'Axe': '#8b0000',
        'Teemo': '#90EE90'
    };

    characters.forEach((characterName, index) => {
        const hpBar = document.createElement('div');
        hpBar.className = 'hp-bar';
        hpBar.innerHTML = `
            <div class="ball-indicator" style="background: ${characterColors[characterName]}"></div>
            <div class="ball-name">${characterName}</div>
            <div class="hp-container">
                <div class="hp-background"></div>
                <div class="hp-fill" id="hp${index}" style="background: ${characterColors[characterName]}"></div>
            </div>
            <div class="hp-text" id="hpText${index}">100</div>
        `;
        hpUI.appendChild(hpBar);
    });

    // Store character mapping for HP updates
    window.characterHPMapping = {};
    characters.forEach((characterName, index) => {
        window.characterHPMapping[characterName] = {
            hpFill: `hp${index}`,
            hpText: `hpText${index}`,
            color: characterColors[characterName]
        };
    });
}

function startGameWithCharacters(characters) {
    gameStarted = true;
    balls = [];
    arrows = [];
    hooks = [];
    staticFields = [];
    flyingSlashes = [];
    teleportSlashes = [];
    yasuoUltimateSlashes = [];
    yasuoUltimateSlashEffects = [];
    if (!window.elvenArrows) window.elvenArrows = [];
    if (!window.bloodEffects) window.bloodEffects = [];
    if (!window.counterHelixEffects) window.counterHelixEffects = [];
    if (!window.berserkerCallRangeEffects) window.berserkerCallRangeEffects = [];
    if (!window.noxiousTraps) window.noxiousTraps = [];

    // Create balls based on selected characters
    const characterTypes = {
        'Arrow': BALL_TYPES.RED,
        'Luffy': BALL_TYPES.BLUE,
        'Naruto': BALL_TYPES.ORANGE,
        'Yasuo': BALL_TYPES.PURPLE,
        'Blitzcrank': BALL_TYPES.CYAN,
        'Zoro': BALL_TYPES.GREEN,
        'Legolas': BALL_TYPES.ELVEN_ARCHER,
        'Axe': BALL_TYPES.AXE,
        'Teemo': BALL_TYPES.TEEMO
    };

    // Position characters on opposite sides
    const ball1 = new Ball(100, 150, characterTypes[characters[0]]);
    ball1.playerIndex = 0;
    balls.push(ball1);

    const ball2 = new Ball(300, 150, characterTypes[characters[1]]);
    ball2.playerIndex = 1;
    balls.push(ball2);

    // Populate Character VS Panel
    const characterImages = {
        'Arrow': 'arrow(character).png',
        'Luffy': 'luffy.png',
        'Naruto': 'Naruto.png',
        'Yasuo': 'yasuo.png',
        'Blitzcrank': 'blitzcrank.png',
        'Zoro': 'zoro.png',
        'Legolas': 'legolas.png',
        'Axe': 'axe.png',
        'Teemo': 'teemo.png'
    };

    const characterSkills = {
        'Arrow': ['Arrow Shot'],
        'Luffy': ['Rubber Stretch'],
        'Naruto': ['Shadow Clone', 'Rasengan'],
        'Yasuo': ['Wind Wall', 'Steel Tempest', 'Ultimate'],
        'Blitzcrank': ['Rocket Grab', 'Static Field'],
        'Zoro': ['Flying Slash', 'Teleport Slash', 'Santoryu Mode'],
        'Legolas': ['Swift Shot', 'Mirkwood Stance', "Thranduil's Blessing"],
        'Axe': ['Counter Helix', "Berserker's Call", 'Culling Blade'],
        'Teemo': ['Blinding Dart', 'Move Quick', 'Noxious Trap']
    };

    // Update Player 1 info
    document.getElementById('player1Name').textContent = characters[0];
    document.getElementById('player1Image').style.backgroundImage = `url('${characterImages[characters[0]]}')`;

    // Update Player 2 info
    document.getElementById('player2Name').textContent = characters[1];
    document.getElementById('player2Image').style.backgroundImage = `url('${characterImages[characters[1]]}')`;

    // Update Skills Panel
    const player1SkillsDiv = document.getElementById('player1Skills');
    const player2SkillsDiv = document.getElementById('player2Skills');

    player1SkillsDiv.innerHTML = characterSkills[characters[0]].map(skill =>
        `<span class="skill-name">${skill}</span>`
    ).join('');

    player2SkillsDiv.innerHTML = characterSkills[characters[1]].map(skill =>
        `<span class="skill-name">${skill}</span>`
    ).join('');

    // Show skills panel
    document.getElementById('skillsPanel').style.display = 'flex';

    // Initialize game
    lastTime = performance.now();
    requestAnimationFrame(gameLoop);
}

// Game controls
function clearBalls() {
    console.log('🔍 clearBalls called, gameStarted:', gameStarted);

    if (gameStarted) {
        // Return to character selection
        gameStarted = false;
        document.getElementById('characterSelect').style.display = 'block';
        document.getElementById('gameUI').style.display = 'none';
        document.getElementById('skillsPanel').style.display = 'none';

        // Reset selection
        debugSelectedCharacters('before clearBalls reset', selectedCharacters);
        selectedCharacters = [];
        debugSelectedCharacters('after clearBalls reset', selectedCharacters);

        document.querySelectorAll('.character-card').forEach(card => card.classList.remove('selected'));
        updateSelectedList();
        updateStartButton();
    } else {
        // Normal reset
        balls = [];
        arrows = [];
        blindingDarts = [];
        hooks = [];
        staticFields = [];
        flyingSlashes = [];
        teleportSlashes = [];
        yasuoUltimateSlashes = [];
        yasuoUltimateSlashEffects = [];
        if (window.elvenArrows) window.elvenArrows = [];
        if (window.bloodEffects) window.bloodEffects = [];
        if (window.counterHelixEffects) window.counterHelixEffects = [];
        if (window.berserkerCallRangeEffects) window.berserkerCallRangeEffects = [];
        if (window.noxiousTraps) window.noxiousTraps = [];

        // Reset taunt properties for all balls
        balls.forEach(ball => {
            if (ball) {
                ball.isTaunted = false;
                ball.tauntTarget = null;
                ball.tauntTimer = 0;
            }
        });

        // Reset balls with full HP
        balls.push(new Ball(100, 150, BALL_TYPES.RED));
        balls.push(new Ball(300, 150, BALL_TYPES.BLUE));
        balls.push(new Ball(200, 100, BALL_TYPES.ORANGE));
    }
}

function togglePause() {
    isPaused = !isPaused;
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        togglePause();
    } else if (e.code === 'KeyC') {
        clearBalls();
    } else if (e.code === 'KeyT') {
        // Manual trigger for Zoro's teleport slash
        if (gameStarted) {
            const zoro = balls.find(ball => ball.type.ability === 'three_sword_style');
            if (zoro && !zoro.isTeleporting) {
                // Find nearest enemy
                let nearestEnemy = null;
                let minDistance = Infinity;

                for (let ball of balls) {
                    if (ball !== zoro && ball.health > 0) {
                        const dx = ball.x - zoro.x;
                        const dy = ball.y - zoro.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < minDistance) {
                            minDistance = distance;
                            nearestEnemy = ball;
                        }
                    }
                }

                if (nearestEnemy) {
                    zoro.performTeleportSlash(nearestEnemy);
                    console.log('Manual teleport slash triggered!');
                }
            }
        }
    }
});



// Initialize game
let initialized = false;

function init() {
    if (initialized) {
        console.log('Game already initialized, skipping...');
        return;
    }

    initialized = true;

    // Initialize lastTime to prevent deltaTime issues
    lastTime = performance.now();

    console.log('Initializing game...');
    console.log('Character cards found:', document.querySelectorAll('.character-card').length);

    // Set up character selection event listeners
    document.querySelectorAll('.character-card').forEach(card => {
        console.log('Setting up event listener for:', card.dataset.character);
        card.addEventListener('click', () => {
            console.log('Character card clicked:', card.dataset.character);
            selectCharacter(card.dataset.character);
        });
    });

    // Set up start battle button
    const startButton = document.getElementById('startBattle');
    if (startButton) {
        startButton.addEventListener('click', startBattle);
        console.log('Start battle button event listener set up');
    } else {
        console.error('Start battle button not found!');
    }

    // Show character selection screen initially
    document.getElementById('characterSelect').style.display = 'block';
    document.getElementById('gameUI').style.display = 'none';

    console.log('Character selection screen should be visible');
}

// Start the game when page loads
window.addEventListener('load', init);

// Also try to initialize immediately if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Test function for debugging
function testCharacterSelection() {
    console.log('=== Testing Character Selection ===');
    console.log('Character cards found:', document.querySelectorAll('.character-card').length);
    console.log('Character select div:', document.getElementById('characterSelect'));
    console.log('Start battle button:', document.getElementById('startBattle'));
    console.log('Selected characters array:', selectedCharacters);
    console.log('🔍 selectedCharacters type:', typeof selectedCharacters, 'Array.isArray:', Array.isArray(selectedCharacters));
    console.log('🔍 selectedCharacters length:', selectedCharacters.length);

    // Try to manually select Arrow
    console.log('Attempting to manually select Arrow...');
    selectCharacter('Arrow');
}

// Additional test function to check array state
function checkArrayState() {
    console.log('🔍 === Array State Check ===');
    console.log('selectedCharacters:', selectedCharacters);
    console.log('Type:', typeof selectedCharacters);
    console.log('Is Array:', Array.isArray(selectedCharacters));
    console.log('Length:', selectedCharacters.length);
    console.log('Contents:', [...selectedCharacters]);
}
