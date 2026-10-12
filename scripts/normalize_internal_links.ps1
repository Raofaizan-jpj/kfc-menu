$workspace = Split-Path -Parent $PSScriptRoot
$files = Get-ChildItem -Path $workspace -Filter *.html

$replacements = [ordered]@{
    # Query parameters first
    'href="city.html?city=' = 'href="/city?city='
    "href='city.html?city=" = "href='/city?city="
    'action="menu.html"' = 'action="/menu"'
    "action='menu.html'" = "action='/menu'"

    # Specific city routes
    'href="city-new-york.html"' = 'href="/city-new-york"'
    'href="city-los-angeles.html"' = 'href="/city-los-angeles"'
    'href="city-chicago.html"' = 'href="/city-chicago"'
    'href="city-houston.html"' = 'href="/city-houston"'
    'href="city-miami.html"' = 'href="/city-miami"'
    'href="city-dallas.html"' = 'href="/city-dallas"'
    'href="city-phoenix.html"' = 'href="/city-phoenix"'
    'href="city-philadelphia.html"' = 'href="/city-philadelphia"'
    'href="city-san-antonio.html"' = 'href="/city-san-antonio"'
    'href="city-san-diego.html"' = 'href="/city-san-diego"'
    'href="city-atlanta.html"' = 'href="/city-atlanta"'
    'href="city-orlando.html"' = 'href="/city-orlando"'
    'href="city-las-vegas.html"' = 'href="/city-las-vegas"'
    'href="city-seattle.html"' = 'href="/city-seattle"'
    'href="city-denver.html"' = 'href="/city-denver"'
    'href="city-san-francisco.html"' = 'href="/city-san-francisco"'
    'href="city-boston.html"' = 'href="/city-boston"'
    'href="city-austin.html"' = 'href="/city-austin"'
    'href="city-columbus.html"' = 'href="/city-columbus"'
    'href="city-charlotte.html"' = 'href="/city-charlotte"'
    'href="city-indianapolis.html"' = 'href="/city-indianapolis"'
    'href="city-jacksonville.html"' = 'href="/city-jacksonville"'

    # Core category routes
    'href="signature-boxes.html"' = 'href="/signature-boxes"'
    'href="family-deals.html"' = 'href="/family-deals"'
    'href="editorial-policy.html"' = 'href="/editorial-policy"'
    'href="terms-of-service.html"' = 'href="/terms-of-service"'
    'href="privacy-policy.html"' = 'href="/privacy-policy"'
    'href="menu.html"' = 'href="/menu"'
    'href="burgers.html"' = 'href="/burgers"'
    'href="chicken.html"' = 'href="/chicken"'
    'href="combos.html"' = 'href="/combos"'
    'href="snacks.html"' = 'href="/snacks"'
    'href="beverages.html"' = 'href="/beverages"'
    'href="deals.html"' = 'href="/deals"'
    'href="cities.html"' = 'href="/cities"'
    'href="city.html"' = 'href="/cities"'
    'href="about.html"' = 'href="/about"'
    'href="contact.html"' = 'href="/contact"'
    'href="disclaimer.html"' = 'href="/disclaimer"'
    'href="index.html"' = 'href="/"'

    # Single-quote variations
    "href='city-new-york.html'" = "href='/city-new-york'"
    "href='city-los-angeles.html'" = "href='/city-los-angeles'"
    "href='city-chicago.html'" = "href='/city-chicago'"
    "href='city-houston.html'" = "href='/city-houston'"
    "href='city-miami.html'" = "href='/city-miami'"
    "href='city-dallas.html'" = "href='/city-dallas'"
    "href='signature-boxes.html'" = "href='/signature-boxes'"
    "href='family-deals.html'" = "href='/family-deals'"
    "href='editorial-policy.html'" = "href='/editorial-policy'"
    "href='terms-of-service.html'" = "href='/terms-of-service'"
    "href='privacy-policy.html'" = "href='/privacy-policy'"
    "href='menu.html'" = "href='/menu'"
    "href='burgers.html'" = "href='/burgers'"
    "href='chicken.html'" = "href='/chicken'"
    "href='combos.html'" = "href='/combos'"
    "href='snacks.html'" = "href='/snacks'"
    "href='beverages.html'" = "href='/beverages'"
    "href='deals.html'" = "href='/deals'"
    "href='cities.html'" = "href='/cities'"
    "href='city.html'" = "href='/cities'"
    "href='about.html'" = "href='/about'"
    "href='contact.html'" = "href='/contact'"
    "href='disclaimer.html'" = "href='/disclaimer'"
    "href='index.html'" = "href='/'"
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
    $orig = $content

    foreach ($k in $replacements.Keys) {
        $content = $content.Replace($k, $replacements[$k])
    }

    if ($content -ne $orig) {
        [System.IO.File]::WriteAllText($f.FullName, $content, $utf8NoBom)
        Write-Host "Normalized internal links in: $($f.Name)"
    }
}

Write-Host "Internal link normalization complete across all HTML files!"
