let user = {
    name: "Raju",
    age: 50,
    sizes: {
        height: 180,
        weight: 70
    }
};

console.log(user.name);
user1 = user;
user2 = Object.assign({}, user);
user3 = structuredClone(user);

user1.name = "Ramu";
console.log(user.name);
user2.name = "Kishore";
console.log(user.name);
user2.sizes.height = 200;
console.log(user.sizes.height);
user3.sizes.height = 300;
console.log(user.sizes.height);
