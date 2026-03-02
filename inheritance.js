var bird = {
    hasWings: true,
    canFly: true,
    hasFeathers: true
}

var eagle = Object.create(bird);
console.log("eagle:", eagle);

console.log("Eagle has Wings:", eagle.hasWings);
console.log("Eagle can Fly:", eagle.canFly);
console.log("Eagle has Feathers:", eagle.hasFeathers);

var eagle2 = Object.create(bird);
console.log("Eagle2 has wings:", eagle2.hasWings);

var penguin = Object.create(bird);
penguin.canFly = false;
console.log("Penguin has wings:", penguin.hasWings);
console.log("Penguin can fly:", penguin.canFly);