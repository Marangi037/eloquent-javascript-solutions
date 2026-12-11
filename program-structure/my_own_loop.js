function loop(value, test_function,update_function, body_function ){
    while (1){
        if (test_function(value)){
            body_function(value);
            value = update_function(value);
        }
        else{
            return;
    }
    }
}
