<?php

namespace App\Controllers;


use App\Models\CustomModel;


use App\Libraries\CustomLibrary;


class Admin extends BaseController
{

	public function __construct(){
		$this->CL=new CustomLibrary();
		
        $db=db_connect();
		$this->model=new CustomModel($db);
		helper(['url', 'form','cookie']);
		
	}
    
    
public function logout(){


    session()->destroy();
    
    return redirect()->to('/admin/admin/login');
    }

    
    
    public function index(){

        	
	    if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }

            $data['meta_title']="Admin Dashboard";
            $data['meta_desc']='<meta name="description" content="Welcome Back!">';
    
            $data['users']=$this->model->resultSelectColumn("users_data",'id',array('active'=>0));
            
            $data['activeTasks']=$this->model->resultSelectAll("tasks",array('expiry<='=>time()));
            $data['expiredTasks']=$this->model->resultSelectAll("tasks",'*',array('expiry>='=>time()));
    
            $data['earned']=$this->model->sumRows("users_data",array(1=>1),'balance');
    
            echo view('admin/header', $data);
    
            echo view('admin/index',$data);
    
            echo view('admin/footer');
        

    }  
    
    public function login()
	{

        if(session()->get('secAdmin')){
            return redirect()->to('/admin');
         }
         			if($_POST){
		
							//get data from input
							$password=$this->request->getVar('password');
							$username=$this->request->getVar('username');
							
							//check if these data supplied match any record in the database
							$fetchData=$this->model->rowSelectColumn('admin_data','*',array('username'=>$username,'password'=>$password));
							
							//if no record matches, then set flashdata to incorrect
							if($fetchData==null){
							session()->setFlashdata('flash_response','<div class="alert alert-danger">Incorrect login details entered</div>');
							//return redirect()->to('/admin/admin/login');
							}

							else{

                                session()->set("secAdmin",$fetchData->adminID);
									
								return redirect()->to('/admin/admin/users');

							}
								
						}		
									
						
										
		$data['meta_title']="Admin Login";
		$data['meta_desc']='<meta name="description" content="Admin"';

	
		//echo view('admin/header', $data);

		echo view('admin/login');

		//echo view('admin/footer');
	}


  



	public function users()
	{
	    if(!session()->get('secAdmin')){
           return redirect()->to('/admin/admin/login');
        }
		
        $data['search']=$this->request->getVar('s');
      
        if($data['search']!=""){
                    
            $condition="(tgusername LIKE '%".$data['search']."%' OR userID LIKE '%".$data['search']."%' OR tgID LIKE '%".$data['search']."%') AND active=0";
        }
        else{
            $condition='active>=0';
        }
		
        
		$pager=service('pager');
		$page=(int)(($this->request->getVar('page')!==null)?$this->request->getVar('page'):1)-1;
		$perPage=1000;
        $offset=($page) * $perPage;

		$rows_offset=" LIMIT ".$perPage." OFFSET ".$offset;
        $total=count($this->model->resultSelectAll('users_data', $condition));
		$data['result']=$this->model->resultCustomQuery('SELECT * FROM users_data WHERE '.$condition.$rows_offset);
		
        $pager->makeLinks($page+1,$perPage,$total);
		$data['pager']=$pager;


        if($_POST['delete']){

            $users=$_POST['users'];
            if($users!=null){
            foreach($users as $u){
                $this->model->deleteData('users_data',array("id"=>$u));
                
            }

                        session()->setFlashdata('flash_response','<div class="alert alert-success">Deleted successfully</div>');
                        return redirect()->to('/admin/admin/users');
                }
            
            else{
                session()->setFlashdata('flash_response','<div class="alert alert-danger">Nothing was selected</div>');
                return redirect()->to('/admin/admin/users');
            }
        }

						echo view('admin/header', $data);

						echo view('admin/users',$data);

						echo view('admin/footer');
				}



            
    public function block_user(){
	
	    if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }

         $userID=1;$this->request->getVar('id');
         $type=$this->request->getVar('type');
         if($type==0){
             $active=1;
         }
         else{
             $active=0;
         }

         $this->model->updateData('users_data', array('id'=>$userID),array('active'=>$active));

         $output['success']='success';
        
         echo json_encode($output);

    }



          
                    
    public function edit(){
	
	    if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }
         
            $id=$this->request->getVar("id")  ;
            $data['user_data']=$this->model->rowSelectColumn('users_data','*',array('id'=>$id));
            
         if($_POST['email']){

                    //validate form input
                    $rules=$this->validate([
                    'email'=>[
                        'rules'=>'required|trim',
                        'errors'=>['required'=>'Email is required']
                    ]]);
                    
                //if there is an error, process the validation error
                if(!$rules){
                        
                $data['error']=$this->validator;
                    
                }
                                else{
                                    $email =htmlspecialchars(trim(strip_tags($this->request->getVar('email'))));
                                    
    
                                    $updateData=array('email'=>$email);

                                    
                                
                                //            if insert is successful
                                if($this->model->updateData('users_data',array('id'=>$id),$updateData)){
                                session()->setFlashdata('flash_response','<div class="alert alert-success">Edited successfully</div>');
                                return redirect()->to('/admin/admin/edit?id='.$id);
                            }
                                
                                }
                            }


                            echo view('admin/header', $data);

                            echo view('admin/edit',$data);
    
                            echo view('admin/footer');
    }




              
    public function addtask(){
        if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }    
         $data['void']=array(1=>1);
            if($_POST){


                    //validate form input
                $rules=$this->validate([
                'icon'=>[
                    'rules'=>'uploaded[icon]|is_image[icon]|ext_in[icon,png,jpg,jpeg,gif]',
                    'label'=>'Icon'
                ]
                
            ]);

            
            //if there is an error, process the validation error
            if(!$rules){
                                        
                $data['error']=$this->validator;
                        
                }
                else{
            
                helper(['ImageResize_helper']);	
                
                //declare desired extension
                $desiredExt='png';
                
                if($_FILES["icon"]["tmp_name"]){
                $img=file_get_contents($_FILES['icon']['tmp_name']);
                    //generate random name for the images
                $fileNameNew = rand(333, 999) . time() . ".".$desiredExt;   
                //declare path for thumbnail and main image 
                $path[1] = './uploads/'. $fileNameNew;
                //create the main image
                if (createThumb($img, $path[1], $desiredExt,200, 200)) {
                    
                $taskID=substr(md5(uniqid(rand())),5,10);
                $title=htmlspecialchars($this->request->getVar('title'));
                $reward=htmlspecialchars($this->request->getVar('reward'));
                $type=htmlspecialchars($this->request->getVar('type'));
                $url=htmlspecialchars($this->request->getVar('url'));
                $subtitle=htmlspecialchars($this->request->getVar('subtitle'));

                $insertData=array('icon'=>$path[1],'title'=>$title,'url'=>$url,'taskID'=>$taskID,'time'=>time(),'reward'=>$reward,'type'=>$type,'subtitle'=>$subtitle);
                
                if($this->model->insertData('tasks',$insertData)){

                    session()->setFlashdata('flash_response','<div class="alert alert-dismissable fade show alert-success">Task has been added</div>');
                                
                    return redirect()->to('/admin/admin/tasks');
            }
        }
        else{
            session()->setFlashdata('flash_response','<div class="alert alert-dismissable fade show alert-danger">Could not upload image</div>');
                                
            return redirect()->to('/admin/admin/addtask');
        }
        
                }
                }   
            }

            
            echo view('admin/header');
                    
            echo view('admin/addtask',$data);

            echo view('admin/footer');
            }



            
    public function addnotifier(){
        if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }    
         $data['void']=array(1=>1);
            if($_POST){


                    //validate form input
                $rules=$this->validate([
                'icon'=>[
                    'rules'=>'uploaded[icon]|is_image[icon]|ext_in[icon,png,jpg,jpeg,gif]',
                    'label'=>'Icon'
                ]
                
            ]);

            
            //if there is an error, process the validation error
            if(!$rules){
                                        
                $data['error']=$this->validator;
                        
                }
                else{
            
                helper(['ImageResize_helper']);	
                
                //declare desired extension
                $desiredExt='png';
                
                if($_FILES["icon"]["tmp_name"]){
                $img=file_get_contents($_FILES['icon']['tmp_name']);
                    //generate random name for the images
                $fileNameNew = rand(333, 999) . time() . ".".$desiredExt;   
                //declare path for thumbnail and main image 
                $path[1] = './uploads/'. $fileNameNew;
                //create the main image
                if (createThumb($img, $path[1], $desiredExt,200, 200)) {
                    
                $notID=substr(md5(uniqid(rand())),5,10);
                $title=htmlspecialchars($this->request->getVar('title'));
                $type=htmlspecialchars($this->request->getVar('type'));
                $url=htmlspecialchars($this->request->getVar('url'));
                $subtitle=htmlspecialchars($this->request->getVar('subtitle'));
                

                $insertData=array('icon'=>$path[1],'title'=>$title,'url'=>$url,'notID'=>$notID,'time'=>time(),'type'=>$type,'subtitle'=>$subtitle);
                
                if($this->model->insertData('notifier',$insertData)){

                    session()->setFlashdata('flash_response','<div class="alert alert-dismissable fade show alert-success">Notifier has been added</div>');
                                
                    return redirect()->to('/admin/admin/notifier');
            }
        }
        else{
            session()->setFlashdata('flash_response','<div class="alert alert-dismissable fade show alert-danger">Could not upload image</div>');
                                
            return redirect()->to('/admin/admin/addnotifier');
        }
        
                }
                }   
            }

            
            echo view('admin/header');
                    
            echo view('admin/addnotifier',$data);

            echo view('admin/footer');
            }


            
    public function notifier()
	{
	    if(!session()->get('secAdmin')){
           return redirect()->to('/admin/admin/login');
        }
		
        $data['result']=$this->model->resultSelectColumn('notifier','*',array(1=>1));
        
						echo view('admin/header', $data);

						echo view('admin/notifiers',$data);

						echo view('admin/footer');
				}



    public function delete_not()
    {
    
        if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }
         else{
            $output['error']='error';
        
        $notID=$this->request->getVar('id');
        
        $not_data=$this->model->rowSelectColumn('notifier', '*',array('notID'=>$notID));
        
        if($not_data!=null){
        if($this->model->deleteData('notifier',array('notID'=>$not_data->notID))){
    
        if(file_exists($not_data->icon)){
            unlink($not_data->icon);
        }
        
        $output['success']='Deleted';
    }
    else{
        $output['error']='Failed';
    }
    }
    echo json_encode($output);
    }
    }
    

                     
    public function editsite(){
	
	    if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }
         
            $data['admin_data']=$this->model->rowSelectColumn('admin_data','*',array('1'=>1));
                        
         if($_POST['username']){

                    //validate form input
                    $rules=$this->validate([
                    'password'=>[
                        'rules'=>'required|min_length[5]',
                        'errors'=>['min_length'=>'Password should not be less than 5 characters']
                    ],
                    'username'=>[
                        'rules'=>'required|min_length[5]',
                        'errors'=>['min_length'=>'Username should not be less than 5 characters']
                    ]
                    ]);

                //if there is an error, process the validation error
                if(!$rules){
                
                                    
                $data['error']=$this->validator;
                
                    
                }
                                else{
                      
                                    
                                    $password=htmlspecialchars(trim(strip_tags($this->request->getVar('password'))));
                                    $username=htmlspecialchars(trim(strip_tags($this->request->getVar('username'))));
                                    $updateData=array('username'=>$username,'password'=>$password);
                                  
                                //if insert is successful
                                if($this->model->updateData('admin_data',array('id'=>1),$updateData)){
                                session()->setFlashdata('flash_response','<div class="alert alert-success">Updated successfully</div>');
                                return redirect()->to('/admin/admin/editsite');
                            }
                                
                                }
                            }


                            echo view('admin/header', $data);

                            echo view('admin/editsite',$data);
    
                            echo view('admin/footer');
    }

    
    public function tasks()
	{
	    if(!session()->get('secAdmin')){
           return redirect()->to('/admin/admin/login');
        }
		
        $data['result']=$this->model->resultSelectColumn('tasks','*',array(1=>1));
        
						echo view('admin/header', $data);

						echo view('admin/tasks',$data);

						echo view('admin/footer');
				}



    public function delete_task()
    {
    
        if(!session()->get('secAdmin')){
            return redirect()->to('/admin/admin/login');
         }
         else{
            $output['error']='error';
        
        $taskID=$this->request->getVar('id');
        
        $task_data=$this->model->rowSelectColumn('tasks', '*',array('taskID'=>$taskID));
        
        if($task_data!=null){
        if($this->model->deleteData('tasks',array('taskID'=>$task_data->taskID))){
    
        if(file_exists($task_data->icon)){
            unlink($task_data->icon);
        }
        
        $output['success']='Deleted';
    }
    else{
        $output['error']='Failed';
    }
    }
    echo json_encode($output);
    }
    }
    
    
    
        
        }


        