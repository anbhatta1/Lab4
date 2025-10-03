
        function originalFunction(){
    function newFunction(){
        return "This is an original function"
    }
return newFunction;

        }
        let myFunction = originalFunction();
        alert(myFunction());
    