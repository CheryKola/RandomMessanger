//Messanger JS for random psyker incantations

const start = ['Hear me Tzeentch!','Oh Changer of Ways!','Weaver of Fate, head my call!'];
const middle = [' Disrupt the tongues of ',' Undo the making of ',' Bestow dreams of mayhem and madness to '];
const end = ['the unwilling','the undeserving','my enemies','your faithful servant','my opposition','the disciples of false powers'];

const incant = () => {
    const startR = Math.round(Math.random()*2);
    const middleR = Math.round(Math.random()*2);
    const endR = Math.round(Math.random()*5);
    const results = start[startR] + middle[middleR] + end[endR];
    return results
} 

console.log(incant())