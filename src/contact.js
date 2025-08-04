const restaurantContent = document.getElementById("content");

export function addContactContent() {
    const html = `<h3>Opening Hours:</h3>
    <div>Open all day, every day!!</div>`;

    restaurantContent.insertAdjacentHTML("beforeend", html);
}
