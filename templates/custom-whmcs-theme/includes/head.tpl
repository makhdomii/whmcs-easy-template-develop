{* 
 * Head includes template
 * Additional head content that can be included in other templates
 *}

<!-- Additional CSS -->
{if $additionalcss}
    {foreach from=$additionalcss item=css}
        <link rel="stylesheet" href="{$css}">
    {/foreach}
{/if}

<!-- Meta Tags -->
{if $pagemeta}
    {foreach from=$pagemeta item=meta}
        <meta name="{$meta.name}" content="{$meta.content}">
    {/foreach}
{/if}

<!-- Open Graph Tags -->
{if $ogtitle}
    <meta property="og:title" content="{$ogtitle}">
{/if}
{if $ogdescription}
    <meta property="og:description" content="{$ogdescription}">
{/if}
{if $ogimage}
    <meta property="og:image" content="{$ogimage}">
{/if}
<meta property="og:type" content="website">
<meta property="og:url" content="{$currentpagelinkback}">

<!-- Twitter Card Tags -->
<meta name="twitter:card" content="summary_large_image">
{if $ogtitle}
    <meta name="twitter:title" content="{$ogtitle}">
{/if}
{if $ogdescription}
    <meta name="twitter:description" content="{$ogdescription}">
{/if}
{if $ogimage}
    <meta name="twitter:image" content="{$ogimage}">
{/if}

<!-- Preload Critical Resources -->
<link rel="preload" href="{$WEB_ROOT}/templates/{$template}/css/style.css" as="style">
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" as="style">
