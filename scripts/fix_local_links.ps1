$files = Get-ChildItem -Path . -Filter *.html

$replacements = [ordered]@{
    # Query string versions first
    'href="/city?city=' = 'href="city.html?city='
    "href='/city?city=" = "href='city.html?city="
    'action="/menu"' = 'action="menu.html"'
    "action='/menu'" = "action='menu.html'"
    
    # Specific routes
    'href="/city-new-york"' = 'href="city-new-york.html"'
    'href="/city-los-angeles"' = 'href="city-los-angeles.html"'
    'href="/city-chicago"' = 'href="city-chicago.html"'
    'href="/city-houston"' = 'href="city-houston.html"'
    'href="/city-miami"' = 'href="city-miami.html"'
    'href="/city-dallas"' = 'href="city-dallas.html"'
    'href="/signature-boxes"' = 'href="signature-boxes.html"'
    'href="/family-deals"' = 'href="family-deals.html"'
    'href="/editorial-policy"' = 'href="editorial-policy.html"'
    'href="/terms-of-service"' = 'href="terms-of-service.html"'
    'href="/privacy-policy"' = 'href="privacy-policy.html"'
    
    # General routes
    'href="/menu"' = 'href="menu.html"'
    'href="/burgers"' = 'href="burgers.html"'
    'href="/chicken"' = 'href="chicken.html"'
    'href="/combos"' = 'href="combos.html"'
    'href="/snacks"' = 'href="snacks.html"'
    'href="/beverages"' = 'href="beverages.html"'
    'href="/deals"' = 'href="deals.html"'
    'href="/cities"' = 'href="cities.html"'
    'href="/city"' = 'href="city.html"'
    'href="/about"' = 'href="about.html"'
    'href="/contact"' = 'href="contact.html"'
    'href="/disclaimer"' = 'href="disclaimer.html"'
    'href="/"' = 'href="index.html"'
    
    # Single quote variations
    "href='/city-new-york'" = "href='city-new-york.html'"
    "href='/city-los-angeles'" = "href='city-los-angeles.html'"
    "href='/city-chicago'" = "href='city-chicago.html'"
    "href='/city-houston'" = "href='city-houston.html'"
    "href='/city-miami'" = "href='city-miami.html'"
    "href='/city-dallas'" = "href='city-dallas.html'"
    "href='/signature-boxes'" = "href='signature-boxes.html'"
    "href='/family-deals'" = "href='family-deals.html'"
    "href='/editorial-policy'" = "href='editorial-policy.html'"
    "href='/terms-of-service'" = "href='terms-of-service.html'"
    "href='/privacy-policy'" = "href='privacy-policy.html'"
    "href='/menu'" = "href='menu.html'"
    "href='/burgers'" = "href='burgers.html'"
    "href='/chicken'" = "href='chicken.html'"
    "href='/combos'" = "href='combos.html'"
    "href='/snacks'" = "href='snacks.html'"
    "href='/beverages'" = "href='beverages.html'"
    "href='/deals'" = "href='deals.html'"
    "href='/cities'" = "href='cities.html'"
    "href='/city'" = "href='city.html'"
    "href='/about'" = "href='about.html'"
    "href='/contact'" = "href='contact.html'"
    "href='/disclaimer'" = "href='disclaimer.html'"
    "href='/'" = "href='index.html'"
}

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
    $orig = $content
    
    foreach ($k in $replacements.Keys) {
        $content = $content.Replace($k, $replacements[$k])
    }

    if ($content -ne $orig) {
        [System.IO.File]::WriteAllText($f.FullName, $content, [System.Text.Encoding]::UTF8)
        Write-Host "Fixed links to relative .html in: $($f.Name)"
    }
}

Write-Host "All HTML files updated to relative links!"
