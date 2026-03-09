
let usersDiv = document.createElement('div');
usersDiv.classList.add('users-container');
document.body.appendChild(usersDiv);


fetch(' https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(users => {
    console.log(users);

    users.forEach(user => {
        let userDiv = document.createElement('div');
        userDiv.classList.add('user');
        let p = document.createElement('p');
        p.innerText  = `${user.id} - ${user.name}`;

        let button = document.createElement('button');
        button.classList.add('button-1');
        button.innerText = 'user details';

        userDiv.append(p,button);
        usersDiv.appendChild(userDiv);

        button.addEventListener('click', (e) => {
            localStorage.setItem('user', JSON.stringify(user));
            document.location.href = 'user-details.html';
        })
    })
})

