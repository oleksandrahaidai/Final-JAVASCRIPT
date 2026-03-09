
let userDetailsDiv = document.createElement('div');
userDetailsDiv.classList.add('userDetails-container');
let user = JSON.parse(localStorage.getItem('user'));
    console.log(user);

// ------------------------ Display all user details-----------------------------------
let userDetails = document.createElement('div');
userDetails.classList.add('user-details');
userDetails.innerText = `
    USER DETAILS:
    id: ${user.id}
    name: ${user.name}
    username: ${user.username}
    email: ${user.email}
    phone: ${user.phone}
    website: ${user.website}
    address:
    city: ${user.address.city}
    street: ${user.address.street}
    suite: ${user.address.suite}
    zipcode: ${user.address.zipcode}
    geo: 
    lat: ${user.address.geo.lat}
    lng: ${user.address.geo.lng}
    company:  
    name: ${user.company.name}
    catchPhrase: ${user.company.catchPhrase}
    bs: ${user.company.bs}`

let button = document.createElement('button');
button.classList.add('button-2');
button.innerText = 'post of current user';

userDetailsDiv.append(userDetails, button);
document.body.appendChild(userDetailsDiv);

//-------------------Display posts of current user----------------------------------
button.addEventListener('click', (e) => {
    fetch(` https://jsonplaceholder.typicode.com/users/${user.id}/posts`)
        .then(res => res.json())
        .then(posts => {
            console.log(posts);
            button.disabled =true;
            let postsDiv = document.createElement('div');
            postsDiv.classList.add('posts-container');
            document.body.append(postsDiv);

            posts.forEach(post => {
                let postsBlock = document.createElement('div');
                postsBlock.classList.add('post-block');
                let postTitle = document.createElement('p');
                postTitle.classList.add('post-title');
                postTitle.innerText = `${post.title}`;
                let postButton = document.createElement('button');
                postButton.classList.add('button-3');
                postButton.innerText = `post details`;
                postsBlock.append(postTitle, postButton);
                postsDiv.appendChild(postsBlock);

                postButton.addEventListener('click', (e) => {
                    console.log(post)
                    localStorage.setItem('post', JSON.stringify(post));
                    document.location. href = 'post-details.html'
                })
            })
        })
})

