<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>{if $pagetitle}{$pagetitle} - {/if}{$companyname}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{$meta_description}">
    <meta name="keywords" content="{$meta_keywords}">
    <meta name="robots" content="index, follow">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="{$WEB_ROOT}/templates/{$template}/images/favicon.ico">
    
    <!-- CSS Files -->
    <link rel="stylesheet" href="{$WEB_ROOT}/templates/{$template}/css/style.css">
    {if $customcss}<link rel="stylesheet" href="{$customcss}">{/if}
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Additional Head Content -->
    {$headoutput}
</head>
<body class="{$bodyclass}">

<!-- Site Header -->
<header class="site-header">
    <div class="main-header">
        <div class="container">
            <div class="header-content">
                <div class="logo">
                    <a href="{$WEB_ROOT}/">
                        {if $companylogo}
                            <img src="{$companylogo}" alt="{$companyname}" class="logo-img">
                        {else}
                            <span class="logo-text">{$companyname}</span>
                        {/if}
                    </a>
                </div>
                
                <nav class="nav-menu">
                    {if $loggedin}
                        <a href="{$WEB_ROOT}/clientarea.php">Dashboard</a>
                        <a href="{$WEB_ROOT}/clientarea.php?action=services">Services</a>
                        <a href="{$WEB_ROOT}/clientarea.php?action=invoices">Invoices</a>
                        <a href="{$WEB_ROOT}/clientarea.php?action=supporttickets">Support</a>
                    {else}
                        <a href="{$WEB_ROOT}/">Back to Website</a>
                        <a href="{$WEB_ROOT}/clientarea.php?action=services">Services</a>
                        <a href="{$WEB_ROOT}/submitticket.php">Support</a>
                        <a href="{$WEB_ROOT}/knowledgebase.php">Knowledge Base</a>
                    {/if}
                </nav>
                
                <div class="header-actions">
                    {if $loggedin}
                        <span class="welcome-text">Welcome, {$clientname}</span>
                        <a href="{$WEB_ROOT}/clientarea.php?action=details" class="btn btn-outline-primary">Profile</a>
                        <a href="{$WEB_ROOT}/logout.php" class="btn btn-outline-primary">Logout</a>
                    {else}
                        <a href="{$WEB_ROOT}/clientarea.php" class="btn btn-primary">Client Login</a>
                        <a href="{$WEB_ROOT}/register.php" class="btn btn-outline-primary">Register</a>
                    {/if}
                </div>
                
                <!-- Mobile Menu Toggle -->
                <button class="mobile-menu-toggle" type="button">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    </div>
    
    <!-- Mobile Menu -->
    <nav class="mobile-menu">
        <div class="mobile-menu-content">
            {if $loggedin}
                <a href="{$WEB_ROOT}/clientarea.php">Dashboard</a>
                <a href="{$WEB_ROOT}/clientarea.php?action=services">Services</a>
                <a href="{$WEB_ROOT}/clientarea.php?action=invoices">Invoices</a>
                <a href="{$WEB_ROOT}/clientarea.php?action=supporttickets">Support</a>
                <a href="{$WEB_ROOT}/clientarea.php?action=details">Profile</a>
                <a href="{$WEB_ROOT}/logout.php">Logout</a>
            {else}
                <a href="{$WEB_ROOT}/">Back to Website</a>
                <a href="{$WEB_ROOT}/clientarea.php?action=services">Services</a>
                <a href="{$WEB_ROOT}/submitticket.php">Support</a>
                <a href="{$WEB_ROOT}/knowledgebase.php">Knowledge Base</a>
                <a href="{$WEB_ROOT}/clientarea.php">Client Login</a>
                <a href="{$WEB_ROOT}/register.php">Register</a>
            {/if}
        </div>
    </nav>
</header>

<!-- Main Content Wrapper -->
<div class="site-wrapper">
    <main class="site-main">
