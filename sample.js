isthere=true;
function by(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
           if(isthere){
            resolve("product found");
           }
           else{
            reject("product not found");
           }
        },1000)
    })
}



function prd(){
    by().then((value) => {
        console.log(value);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("search completed");
    });
}
prd();