function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.toLowerCase();

    let messages = document.getElementById("messages");

    messages.innerHTML +=
    `<div class="user">${input.value}</div>`;

    let response =
    "Please contact the owner for more details.";

    if(message.includes("bedroom"))
        response =
        "The property has 3 spacious bedrooms with wardrobes.";

    else if(message.includes("bathroom"))
        response =
        "There are 2 bathrooms, one attached and one common.";

    else if(message.includes("kitchen"))
        response =
        "The home includes a modular kitchen with ample storage.";

    else if(message.includes("study"))
        response =
        "Yes, a separate study room is available.";

    else if(message.includes("light"))
        response =
        "The house receives excellent natural lighting.";

    else if(message.includes("storage"))
        response =
        "Built-in wardrobes and cabinets provide ample storage.";

    else if(message.includes("window"))
        response =
        "Large windows are available in every room.";

    messages.innerHTML +=
    `<div class="bot">${response}</div>`;

    input.value = "";

    messages.scrollTop =
    messages.scrollHeight;
}