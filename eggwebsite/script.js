function bu1 (){
    let userna=document.getElementById("log1").value ;
    let passwo=document.getElementById("log2").value ;
    if(userna=="" || passwo==""
    ){
        document.getElementById("para1").innerHTML="Please enter both field to login";
        alert("Please enter both fields");
        
    }else{
        document.getElementById("para1").innerHTML="Welcome " + userna;
        alert("Welcome " + userna + " you have logged in successfully to Eggs Infinite Tsukuyomi");
        
    }

}
function reg111(){
    let ge1=document.getElementById("ge11").value ;
    let ge2=document.getElementById("ge12").value ;
    let ge3=document.getElementById("ge13").value ;
    let ge4=document.getElementById("ge14").value ;
    let ge6=document.getElementById("ge16").value ;
    let ge7=document.getElementById("ge17").value ;
    if (ge1==""||ge2==""||ge3==""||ge4==""||ge6==""||ge7==""){
        alert("Please enter all the fields");
    }
    if(ge3<14){
        document.getElementById("dn").innerHTML="You must be older than 14 to register an account";
        alert("You must be older than 14 to register an account");
        return false;
    }
    if(ge6===ge7){
        
    }else{
        alert("The passwords do not match");
        return false;
    }
    if(ge6.length<6){
        alert("The password must be at least 6 characters");
        return false;
    }
    if (ge1==""||ge2==""||ge3==""||ge4==""||ge6==""||ge7==""||ge6!==ge7){

    }else{
        alert("Welcome " + ge1 + " you have been successfully been registered to Eggs Infinite Tsukuyomi");
    }

}