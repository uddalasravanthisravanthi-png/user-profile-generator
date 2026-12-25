const form = document.getElementById("profileForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;
    const image_url = document.getElementById("image_url").value;

    const message = document.getElementById("message");
    const card = document.getElementById("profileCard");

    message.textContent = "";
    card.hidden = true;

    try {

        const response = await fetch("/profile", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error);
        }

        // Build card from server response
        document.getElementById("profileName").textContent = result.name;

        document.getElementById("profileBio").textContent = result.bio;

        document.getElementById("profileImage").src = result.image_url;

        card.hidden = false;

    } catch (error) {

        message.textContent = error.message;

    }

});