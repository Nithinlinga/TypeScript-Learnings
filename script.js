
 
function calculate(){
    let nameError = document.getElementById('nameError')
    let wageError = document.getElementById('wageError')
    
    let result = document.getElementById('result');
    nameError.innerText=''
    wageError.innerText=''
    
    result.innerHTML=''
 
    let name = document.getElementById('name').value
    let wage = parseInt(document.getElementById('wage').value);
    let errorResult=false
 
    for(let i=0;i<name.length;i++){
        if((name[i]>='a' && name[i]<='z') ||(name[i]>='A' && name[i]<='Z') ){

        }
        else{
            errorResult=true
            nameError.innerText='Name should contain only alphabets'
            break;
        }
    }
    
    if(wage<1 || wage>8){
        wageError.innerText='wage should be within 1 and 8'
        errorResult=true
    }
    if(!errorResult){
    var total=0;
    for(let i=1;i<=wage;i++){
        if(i<=4){
            total+=10
        }
        else if(i<=6){
            total+=15;
        }
        else{
            total+=20
        }
    }
    result.innerHTML='<h1>Hi  '+name+' your wage is Rs'+total+'</h1>'
    }
}