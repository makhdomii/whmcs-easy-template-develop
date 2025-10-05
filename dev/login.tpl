<div class="container login">
    <div class="login-page">
        <div class="row justify-content-center">
            <div class="col-md-6 col-lg-4">
                <div class="card login-card">
                    <div class="card-header text-center">
                        <h2>Client Login</h2>
                        <p>Access your client portal</p>
                    </div>
                    <div class="card-body">
                        {if $loginattempts}
                            <div class="alert alert-warning">
                                <strong>Login Attempts:</strong> You have {$loginattempts} failed login attempts. Please try again later.
                            </div>
                        {/if}

                        {if $error}
                            <div class="alert alert-danger">
                                {$error}
                            </div>
                        {/if}

                        <form method="post" action="{$smarty.server.PHP_SELF}" class="login-form">
                            <input type="hidden" name="action" value="login">
                            <div class="form-group">
                                <label for="username" class="form-label">Email Address</label>
                                <input type="email" name="username" id="username" class="form-control" placeholder="your@email.com" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="password" class="form-label">Password</label>
                                <input type="password" name="password" id="password" class="form-control" placeholder="Your password" required>
                            </div>
                            
                            <div class="form-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" name="rememberme">
                                    <span class="checkmark"></span>
                                    Remember me
                                </label>
                            </div>
                            
                            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Login</button>
                        </form>
                        
                        <div class="login-footer">
                            <a href="{$WEB_ROOT}/pwreset.php" class="text-center d-block mt-3">Forgot your password?</a>
                            <a href="{$WEB_ROOT}/register.php" class="text-center d-block mt-2">Don't have an account? Register here</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
