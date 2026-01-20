"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
class Main {
    constructor() {
        this.recipes = [];
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });
    }
    start() {
        console.log("Recipe Management App");
        this.showMenu();
    }
    showMenu() {
        console.log("1. Add Recipe");
        console.log("2. Update Recipe");
        console.log("3. Delete Recipe");
        console.log("4. View Recipes");
        console.log("5. Exit");
        this.rl.question("Enter your choice: ", (choice) => {
            switch (choice) {
                case "1":
                    this.addRecipe();
                    break;
                case "2":
                    this.updateRecipe();
                    break;
                case "3":
                    this.deleteRecipe();
                    break;
                case "4":
                    this.viewRecipes();
                    break;
                case "5":
                    console.log("Exit");
                    this.rl.close();
                    break;
                default:
                    console.log("Invalid choice! Please Enter Valid Choice ");
                    this.showMenu();
            }
        });
    }
    addRecipe() {
        this.rl.question("Enter Recipe Name: ", (name) => {
            this.rl.question("Enter Recipe Type: ", (type) => {
                this.rl.question("Enter Description: ", (description) => {
                    const recipe = {
                        id: Date.now(),
                        name: name,
                        type: type,
                        description: description,
                    };
                    this.recipes.push(recipe);
                    console.log("Recipe Added Successfully");
                    this.showMenu();
                });
            });
        });
    }
    updateRecipe() {
        this.rl.question("Enter Recipe ID to Update: ", (id) => {
            const recipe = this.recipes.find((r) => r.id === Number(id));
            if (!recipe) {
                console.log("Recipe not found");
                return this.showMenu();
            }
            else {
                this.rl.question("Enter New Name: ", (name) => {
                    this.rl.question("Enter New Type: ", (type) => {
                        this.rl.question("Enter New Description: ", (description) => {
                            recipe.name = name;
                            recipe.type = type;
                            recipe.description = description;
                            console.log("Recipe Updated");
                            this.showMenu();
                        });
                    });
                });
            }
        });
    }
    deleteRecipe() {
        this.rl.question("Enter Recipe ID to Delete: ", (id) => {
            const index = this.recipes.findIndex((r) => r.id === Number(id));
            if (index === -1) {
                console.log("Recipe not found");
            }
            else {
                this.recipes.splice(index, 1);
                console.log("Recipe Deleted");
            }
            this.showMenu();
        });
    }
    viewRecipes() {
        if (this.recipes.length === 0) {
            console.log("No recipes available");
        }
        else {
            console.log("\n Recipes List: \n");
            this.recipes.forEach((r) => {
                console.log(`ID: ${r.id}`);
                console.log(`Name: ${r.name}`);
                console.log(`Type: ${r.type}`);
                console.log(`Description: ${r.description}`);
                console.log();
            });
        }
        this.showMenu();
    }
}
const app = new Main();
app.start();
//# sourceMappingURL=index.js.map