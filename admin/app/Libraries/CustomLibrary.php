<?php



namespace App\Libraries;

class CustomLibrary extends \App\Controllers\BaseController
{


    function sendMail($to,$subject,$message,$title){

        $open_wrapper = "
        <html>
        <body>
        <div style='line-height:1.5;box-shadow:0 0 8px lightgrey; padding:25px;border-radius:15px;' >
        <div style='text-align:center;border-radius:15px;background:#4A708B;color:white; padding:13px;' >";
        if($title!=''){
        $open_wrapper.='<h2>RESET YOUR PASSWORD</h2>';
        }
        
        $open_wrapper.="<br/></b></div><br/><span style='font-size:110%;text-align:justify;'>".$message."

        </body>
        </html>";

        // Always set content-type when sending HTML email
        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";

        // More headers
        $headers .= 'From: Budget Cool <info@budgetcool.ng>' . "\r\n";
                
        if(mail($to,$subject,$message,$headers)) {
        return true;
            }
            else{
                return false;
            }

}



function authUser(){

    
 
    if(!session()->get('loggedID')){

    session()->set('redirect',current_url(true));
    
        
        return true;
    }
    
    return false;
  }
}