const inventory = [];

export function addItem(item) {
    inventory.push(item);
    console.log(`${item} has been added to the inventory`);
}

export function removeItem(item) {
    let idx = inventory.indexOf(item);
    idx === -1 ? console.log(`${item} does not exist in inventory`) : inventory.splice(idx,1);
    console.log(`${item} has been removed from the inventory`);
}


export function listItems() {
    console.log("here are the items in your inventory:")
    inventory.forEach(item => console.log(item));
}