const restaurantContent = document.getElementById("content");

export function addMenuContent() {
    const menuTitle = document.createElement("h3");
    const menuItem = document.createElement("div");

    menuTitle.textContent = "World Famous Bearu";
    menuItem.textContent =
        "The one and only pale beer with a touch of sweetness";

    restaurantContent.appendChild(menuTitle);
    restaurantContent.appendChild(menuItem);
}
