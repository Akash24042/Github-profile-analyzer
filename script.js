const usernameInput = document.getElementById("usernameInput");
const searchButton = document.getElementById("searchButton");

const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileBio = document.getElementById("profileBio");
const githubLink = document.getElementById("githubLink");

const repositories = document.getElementById("repositories");
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const gists = document.getElementById("gists");

const errorMessage = document.getElementById("errorMessage");

searchButton.addEventListener("click", searchUser);

async function searchUser() {

    const username = usernameInput.value.trim();

    if (username === "") {
        errorMessage.textContent = "Please enter a GitHub username";
        return;
    }

    errorMessage.textContent = "Loading...";

    try {

        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        profileImage.src = data.avatar_url;

        profileName.textContent =
            data.name || "Name not available";

        profileUsername.textContent =
            "@" + data.login;

        profileBio.textContent =
            data.bio || "No bio available";

        githubLink.href =
            data.html_url;

        repositories.textContent =
            data.public_repos;

        followers.textContent =
            data.followers;

        following.textContent =
            data.following;

        gists.textContent =
            data.public_gists;

        errorMessage.textContent = "";

    } catch (error) {

        errorMessage.textContent =
            "GitHub user not found";

    }

}