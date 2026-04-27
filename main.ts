import { Formatting, LAB_VERSION } from './utils';

console.log(`Версія лаби: ${LAB_VERSION}`);
console.log(Formatting.toUpperCase("модулі працюють"));

interface UserProfile {
    id: number;        
    username: string;   
    age?: number;       
}


const userId: number = 19; 
const fullName: string = "Савчук Артем";


function getWelcomeMessage(user: UserProfile): string {
    return `Вітаю, ${user.username}! Твій номер у системі: ${user.id}.`;
}


const student: UserProfile = {
    id: userId,
    username: fullName
};


console.log(getWelcomeMessage(student));

class WebDeveloper {
    public readonly name: string;
    private skillLevel: number;

    constructor(name: string, level: number) {
        this.name = name;
        this.skillLevel = level;
    }

    public getStatus(): string {
        return `Розробник: ${this.name}, Рівень навичок: ${this.skillLevel}%`;
    }
}


function wrapInArray<T>(item: T): T[] {
    return [item];
}


const dev = new WebDeveloper("Артем", 85);
console.log(dev.getStatus());
console.log(wrapInArray<string>("TypeScript Lab Done"));