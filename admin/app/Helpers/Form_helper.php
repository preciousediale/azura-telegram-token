
<?php

function text_error($validation, $field){

    if(isset($validation)){
    
    if($validation->hasError($field)){
        return '<div class="color-red-dark ">'.$validation->getError($field).'</div>';

    }
    return false;
}
}



function alert_error($validation, $field){

    if(isset($validation)){
    
    if($validation->hasError($field)){
        return '<div class="alert alert-danger my-1 px-3 font-12" style="padding-top:1px;padding-bottom:1px">'.$validation->getError($field).'</div>';

    }
    return false;
}
}