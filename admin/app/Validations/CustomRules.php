<?php
namespace App\Validations;

class CustomRules{

  
    function valid_username(string $str, string &$error=null):bool{
      
        if  (!preg_match('/[^A-Za-z0-9\_]/', $str)) {
          
            return true;
      }
      return false;
    }
}