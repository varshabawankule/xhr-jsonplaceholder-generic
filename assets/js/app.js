const cl = console.log;

const postForm = document.getElementById('postForm');
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const userIdControl = document.getElementById('userId');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const spinner = document.getElementById('spinner');




const BASE_URL = `https://jsonplaceholder.typicode.com`;
const POSTS_URL= `${BASE_URL}/posts`;
const postContainer=document.getElementById('postContainer');
function snackbar(msg,icon){
    Swal.fire({
        title: msg,
        icon:icon,
        timer:3000

    })
}

let postArr=[];
const createPostCards= arr =>{
    let result = ''

    for(let i=arr.length-1 ; i>=0; i--){
        //cl(arr[i])

    result +=`  <div class="col-md-4 mb-3" id="${arr[i].id}">
            <div class="card h-100">
                <div class="card-header">
                    <h3>${arr[i].title}</h3>
                </div>
                <div class="card-body">
                    <p class="m-0">
                        ${arr[i].body}
                    </p>
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <button onclick= "onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                    <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>

                </div>
            </div>
        </div>
    
    

        
    `
 }
    postContainer.innerHTML= result;
}

function makeApiCall (method_name, api_url, msgbody=null, cbFun){

    let xhr = new XMLHttpRequest();
    xhr.open(method_name, api_url, true)
    xhr.send(msgbody)
    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status<= 299){
            let res = JSON.parse(xhr.response)
            cbFun(res)
            
        }else{
            snackbar('Something went wrong!!!')
        }

        
    }
}

makeApiCall ("GET", POSTS_URL, null, createPostCards)