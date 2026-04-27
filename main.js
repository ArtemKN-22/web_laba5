"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("./utils");
console.log(`Версія лаби: ${utils_1.LAB_VERSION}`);
console.log(utils_1.Formatting.toUpperCase("модулі працюють"));
const userId = 19;
const fullName = "Савчук Артем";
function getWelcomeMessage(user) {
    return `Вітаю, ${user.username}! Твій номер у системі: ${user.id}.`;
}
const student = {
    id: userId,
    username: fullName
};
console.log(getWelcomeMessage(student));
class WebDeveloper {
    constructor(name, level) {
        this.name = name;
        this.skillLevel = level;
    }
    getStatus() {
        return `Розробник: ${this.name}, Рівень навичок: ${this.skillLevel}%`;
    }
}
function wrapInArray(item) {
    return [item];
}
const dev = new WebDeveloper("Артем", 85);
console.log(dev.getStatus());
console.log(wrapInArray("TypeScript Lab Done"));
