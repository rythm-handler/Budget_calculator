//user name
function user_Name(){
    let username = document.getElementById('user_Name').value;
    
    if(!username){
        alert('enter your username');
    }
    if(username){

        let user = {
            user1 : username  
        };
        localStorage.setItem(username,JSON.stringify(user));
        window.location = '/home.html'
        alert(`Welcome ${username}, You are loggin In `);

    }
}

//display name
let 

let  = document.getElementById('u_n')
u_n.innerText = `Welcome ${username}`

// logout
function logOut(){
    window.location = "/index.html"
    localStorage.clear()
}