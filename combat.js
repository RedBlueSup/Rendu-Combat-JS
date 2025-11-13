let FighterOne = {
    Name: "Thrace",
    HP : 100,
    AttackDamage : 30,
    Accuracy : 0.8
}

let FighterTwo = {
    Name: "Lion",
    HP : 200,
    AttackDamage : 35,
    Accuracy : 0.4
}

function Attack(attacker, defender)
{
    if (HitOrMiss(attacker.Accuracy))
    {
        defender.HP -= attacker.AttackDamage
        console.log(`${attacker.Name} inflige ${attacker.AttackDamage} dégâts à ${defender.Name}`)
        console.log(`Il reste ${Math.max(defender.HP,0)} PV à ${defender.Name}`)
    }
    else {console.log(`${attacker.Name} rate son attaque`)}
}

function HitOrMiss(currentAccuracy)
{
    procRoll = Math.random()
    return procRoll <= currentAccuracy
}


while (FighterTwo.HP > 0 && FighterOne.HP > 0)
{
if (FighterOne.HP > 0) {Attack(FighterOne, FighterTwo)}
if (FighterTwo.HP > 0) {Attack(FighterTwo, FighterOne)}
}

if (FighterTwo.HP <= 0) {console.log(`${FighterTwo.Name} est mort. ${FighterOne.Name} a gagné le combat`);}
else {console.log(`${FighterOne.Name} est mort. ${FighterTwo.Name} a gagné le combat`);}



