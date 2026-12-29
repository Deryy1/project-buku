const messageForm = document.querySelector("#message-form");
const messagesList = document.querySelector("#messages-list");

messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(messageForm);
    const name = formData.get("name").trim();
    const message = formData.get("message").trim();

    if (!name || !message) {
        return;
    }

    const emptyState = messagesList.querySelector(".empty-state");
    if (emptyState) {
        emptyState.remove();
    }

    const messageCard = document.createElement("article");
    messageCard.className = "message-card";

    const sender = document.createElement("h3");
    sender.textContent = name;

    const content = document.createElement("p");
    content.textContent = message;

    messageCard.append(sender, content);
    messagesList.prepend(messageCard);
    messageForm.reset();
    messageForm.elements.name.focus();
});