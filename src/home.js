const restaurantContent = document.getElementById("content");

export function addHomeContent() {
    const description = document.createElement("div");

    description.textContent =
        "We are a family of bears who sell bucket loads of beer! Oursecret ingredient is putting a tad of honey into each pint to add a touch of sweetness!!";

    restaurantContent.appendChild(description);
}
