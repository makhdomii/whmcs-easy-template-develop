{include file="$template/includes/header.tpl"}

<div class="container">
    <div class="register-page">
        <div class="flex justify-center w-full">
            <div class="w-full max-w-2xl">
                <div class="card register-card">
                    <div class="card-header text-center">
                        <h2>Create Account</h2>
                        <p>Join us and start managing your services</p>
                    </div>
                    <div class="card-body">
                        {if $error}
                            <div class="alert alert-danger">
                                {$error}
                            </div>
                        {/if}

                        <form method="post" action="{$smarty.server.PHP_SELF}" class="register-form">
                            <input type="hidden" name="action" value="register">
                            
                            <div class="grid grid-cols-2 gap-md">
                                <div class="form-group">
                                    <label for="firstname" class="form-label">First Name *</label>
                                    <input type="text" name="firstname" id="firstname" class="form-control" value="{$firstname}" required>
                                </div>
                                <div class="form-group">
                                    <label for="lastname" class="form-label">Last Name *</label>
                                    <input type="text" name="lastname" id="lastname" class="form-control" value="{$lastname}" required>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label for="email" class="form-label">Email Address *</label>
                                <input type="email" name="email" id="email" class="form-control" value="{$email}" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="phonenumber" class="form-label">Phone Number</label>
                                <input type="tel" name="phonenumber" id="phonenumber" class="form-control" value="{$phonenumber}">
                            </div>
                            
                            <div class="form-group">
                                <label for="companyname" class="form-label">Company Name</label>
                                <input type="text" name="companyname" id="companyname" class="form-control" value="{$companyname}">
                            </div>
                            
                            <div class="row">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="password" class="form-label">Password *</label>
                                        <input type="password" name="password" id="password" class="form-control" required>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="password2" class="form-label">Confirm Password *</label>
                                        <input type="password" name="password2" id="password2" class="form-control" required>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" name="marketingemails" {if $marketingemails}checked{/if}>
                                    <span class="checkmark"></span>
                                    I would like to receive marketing emails
                                </label>
                            </div>
                            
                            <div class="form-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" name="terms" required>
                                    <span class="checkmark"></span>
                                    I agree to the <a href="{$WEB_ROOT}/terms.php" target="_blank">Terms of Service</a> and <a href="{$WEB_ROOT}/privacy.php" target="_blank">Privacy Policy</a> *
                                </label>
                            </div>
                            
                            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Create Account</button>
                        </form>
                        
                        <div class="register-footer">
                            <p class="text-center mt-3">
                                Already have an account? 
                                <a href="{$WEB_ROOT}/clientarea.php">Login here</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

{include file="$template/includes/footer.tpl"}
