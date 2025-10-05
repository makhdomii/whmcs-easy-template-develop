    </main>
    
    <!-- Site Footer -->
    <footer class="site-footer">
        <div class="container">
            <div class="footer-content">
                <div class="row">
                    <div class="col-md-4">
                        <div class="footer-section">
                            <h5>{$companyname}</h5>
                            <p>{$companytagline}</p>
                            {if $companyaddress}
                                <div class="footer-address">
                                    <p>{$companyaddress}</p>
                                </div>
                            {/if}
                        </div>
                    </div>
                    
                    <div class="col-md-4">
                        <div class="footer-section">
                            <h5>Quick Links</h5>
                            <ul class="footer-links">
                                {if $loggedin}
                                    <li><a href="{$WEB_ROOT}/clientarea.php">Dashboard</a></li>
                                    <li><a href="{$WEB_ROOT}/clientarea.php?action=services">Services</a></li>
                                    <li><a href="{$WEB_ROOT}/clientarea.php?action=invoices">Invoices</a></li>
                                    <li><a href="{$WEB_ROOT}/clientarea.php?action=supporttickets">Support</a></li>
                                {else}
                                    <li><a href="{$WEB_ROOT}/">Home</a></li>
                                    <li><a href="#services">Services</a></li>
                                    <li><a href="#support">Support</a></li>
                                    <li><a href="#contact">Contact</a></li>
                                {/if}
                            </ul>
                        </div>
                    </div>
                    
                    <div class="col-md-4">
                        <div class="footer-section">
                            <h5>Support</h5>
                            <ul class="footer-links">
                                <li><a href="{$WEB_ROOT}/knowledgebase.php">Knowledge Base</a></li>
                                <li><a href="{$WEB_ROOT}/submitticket.php">Submit Ticket</a></li>
                                <li><a href="{$WEB_ROOT}/downloads.php">Downloads</a></li>
                                <li><a href="{$WEB_ROOT}/networkstatus.php">Network Status</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <div class="row">
                        <div class="col-md-6">
                            <p>&copy; {$smarty.now|date_format:"%Y"} {$companyname}. All rights reserved.</p>
                        </div>
                        <div class="col-md-6 text-right">
                            <div class="footer-legal">
                                <a href="{$WEB_ROOT}/terms.php">Terms of Service</a>
                                <a href="{$WEB_ROOT}/privacy.php">Privacy Policy</a>
                                {if $loggedin}
                                    <a href="{$WEB_ROOT}/logout.php">Logout</a>
                                {/if}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</div>

<!-- JavaScript Files -->
<script src="{$WEB_ROOT}/templates/{$template}/js/custom.js"></script>

<!-- Additional Footer Content -->
{$footeroutput}

</body>
</html>
