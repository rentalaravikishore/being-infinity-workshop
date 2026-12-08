const users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

let curId = 0;
function toggleUser() {
    if (curId == 0) {
        curId = 1;
    }
    else { curId = 0; }

    const userImage = document.getElementById("card");
    userImage.src = users[curId].image;
    const userName = document.getElementById("user-name");
    userName.innerText = users[curId].name;
    const userGender = document.getElementById("user-gender");
    userGender.innerText = users[curId].gender;
}
function randomUser() {
    fetch("https://randomuser.me/api")
        .then(function (res) {
            if (!res.ok) {
                throw new Error("Unable to load random user");
            }
            return res.json();
        })
        .then(function (data) {
            const person = data.results[0];

            document.getElementById("card").src = person.picture.medium;
            document.getElementById("user-name").innerText =
                person.name.first + " " + person.name.last;
            document.getElementById("user-gender").innerText = person.gender;
        })
        .catch(function (error) {
            console.error(error);
        });
}