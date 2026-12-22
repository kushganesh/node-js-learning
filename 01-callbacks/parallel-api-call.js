
const APIURL = 'https://jsonplaceholder.typicode.com/users'

function getUser(userId, callback) {
    fetch(`${APIURL}/${userId}`).then((res) => {
        if (!res.ok) {
            return new Error(`HTTP Error: ${res.status}`);
        }
        return res.json();
    }).then((user) => {
        if (!user) return;
        callback(null, user);
    }).catch((err) => {
        callback(err, null);
    })


}

let arr = [1, 2, 3, 4];

function printUser(err, user) {
    if (err) {
        console.error("Error :", err.message);
        return;
    }
    console.log(user.name);
}

arr.forEach((userId) => {
    console.log("user", userId)
    getUser(userId, printUser);
});

