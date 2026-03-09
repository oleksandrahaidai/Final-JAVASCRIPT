
//------------------Display all post details-------------------------  ------
let postDetailsDiv = document.createElement('div');
postDetailsDiv.classList.add('post-details');
let post = JSON.parse(localStorage.getItem('post'));
console.log(post);

postDetailsDiv.innerText = `
    POST DETAILS:
    userId: ${post.userId}
    id: ${post.id}
    title: ${post.title}
    body: ${post.body}`

//-------------------Display all comments to current post----------------------
let commentsDiv = document.createElement('div');
commentsDiv.classList.add('comments-container');

fetch (`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`)
.then(res => res.json())
.then(comments => {
    console.log(comments);

    comments.forEach(comment => {
        let postComment = document.createElement('div');
        postComment.innerText = `${comment.body}`;
        postComment.classList.add('comment');
        commentsDiv.appendChild(postComment);
    })
})

document.body.append(postDetailsDiv, commentsDiv);