
<div class="content">
    <div class="container">
        <div class="page-title">
            <h3>Add Task</h3>
        </div>
        <div class="row">
            <div class="col-lg-8 offset-lg-2">
                <div class="card">
                    <div class="card-header">Add Task</div>
                    <div class="card-body">
                    <?=session()->get('flash_response');?>
                        <form method="post" action="" enctype="multipart/form-data">
                            
                            <div class="form-group">
                            <label for="name">Task Title<span class="text-danger">*</span></label>
                            <br>
                                <input type="text" name="title" class="form-control" placeholder="Title" required/>
                            </div>
                            
                            <div class="form-group">
                                <label for="name">Brief Description <span class="text-danger">*</span></label>
                                <br>
                                <textarea name="subtitle" class="w-100"required placeholder="Short Description" rows="4"></textarea>
                                <?=alert_error($error,'subtitle');?>
                            </div>

                            <div class="form-group">
                                <label for="name">Select Type<span class="text-danger">*</span></label>
                                <br>
                                <select class="form-control" required name="type">
                                    <option value="">Select Type</option>
                                    <option value="specials">Specials</option>
                                    <option value="regular">Regular</option>
                                </select>
                                
                            </div>

                            <div class="form-group">
                            <label for="name">Reward (AZR)<span class="text-danger">*</span></label>
                            <br>
                                <input type="number" name="reward" class="form-control" placeholder="Reward" required/>
                            </div>

                            <div class="form-group">
                            <label for="name">Task URL<span class="text-danger">*</span></label>
                            <br>
                                <input type="url" name="url" class="form-control" placeholder="Landing Url" required/>
                            </div>
                            
                            
                            <div class="form-group">
                            <label for="name">Square Icon<span class="text-danger">*</span></label>
                            <br>
                                <input type="file" accept="images/*" name="icon" class="form-control" required/>
                                <?=alert_error($error,'icon');?>
                            </div>
                            

                       

                            <div class="form-group">
                                <input type="submit" name="submit" class="btn btn-success" value="Add Task" />
                            </div>


                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

