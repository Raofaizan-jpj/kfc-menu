$templatePath = Join-Path $PSScriptRoot "template_city.html"
$jsonPath = Join-Path $PSScriptRoot "cities_data.json"
$workspace = Split-Path -Parent $PSScriptRoot

$template = [System.IO.File]::ReadAllText($templatePath, [System.Text.Encoding]::UTF8)
$rawJson = [System.IO.File]::ReadAllText($jsonPath, [System.Text.Encoding]::UTF8)
$cities = ConvertFrom-Json $rawJson
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

foreach ($c in $cities) {
    $slug = $c.slug
    $name = $c.name
    $state = $c.state
    $heroSubtitle = $c.heroSubtitle
    $taxRate = $c.taxRate
    $taxDetails = $c.taxDetails
    $popularCombo = $c.popularCombo
    $deliveryHours = $c.deliveryHours
    $canonicalUrl = "https://kfc-menu-orpin.vercel.app/city-" + $slug

    # Build FAQ JSON
    $faqJsonItems = [System.Collections.Generic.List[string]]::new()
    foreach ($f in $c.faqs) {
        $q = $f.q.Replace('"', '\"')
        $a = $f.a.Replace('"', '\"')
        $item = "        {`n          `"@type`": `"Question`",`n          `"name`": `"" + $q + "`",`n          `"acceptedAnswer`": {`n            `"@type`": `"Answer`",`n            `"text`": `"" + $a + "`"`n          }`n        }"
        $faqJsonItems.Add($item)
    }
    $faqJsonArray = [string]::Join(",`n", $faqJsonItems)

    # Build Location Badges HTML
    $badges = [System.Collections.Generic.List[string]]::new()
    foreach ($h in $c.highlights) {
        $badge = "        <div class=`"city-location-badge`"><span class=`"loc-pin`">&#128205;</span><span>" + $h + "</span></div>"
        $badges.Add($badge)
    }
    $badgesHtml = [string]::Join("`n", $badges)

    # Build Accordion FAQ HTML
    $accordions = [System.Collections.Generic.List[string]]::new()
    foreach ($f in $c.faqs) {
        $acc = "        <div class=`"accordion-item`">`n          <button class=`"accordion-header`">`n            " + $f.q + "`n            <span class=`"accordion-icon`">&#9660;</span>`n          </button>`n          <div class=`"accordion-body`">`n            " + $f.a + "`n          </div>`n        </div>"
        $accordions.Add($acc)
    }
    $accordionsHtml = [string]::Join("`n", $accordions)

    # Replace placeholders
    $pageHtml = $template
    $pageHtml = $pageHtml.Replace('{{CITY_SLUG}}', $slug)
    $pageHtml = $pageHtml.Replace('{{CITY_NAME}}', $name)
    $pageHtml = $pageHtml.Replace('{{CITY_STATE}}', $state)
    $pageHtml = $pageHtml.Replace('{{HERO_SUBTITLE}}', $heroSubtitle)
    $pageHtml = $pageHtml.Replace('{{TAX_RATE}}', $taxRate)
    $pageHtml = $pageHtml.Replace('{{TAX_DETAILS}}', $taxDetails)
    $pageHtml = $pageHtml.Replace('{{POPULAR_COMBO}}', $popularCombo)
    $pageHtml = $pageHtml.Replace('{{DELIVERY_HOURS}}', $deliveryHours)
    $pageHtml = $pageHtml.Replace('{{CANONICAL_URL}}', $canonicalUrl)
    $pageHtml = $pageHtml.Replace('{{FAQ_JSON_ARRAY}}', $faqJsonArray)
    $pageHtml = $pageHtml.Replace('{{LOCATION_BADGES_HTML}}', $badgesHtml)
    $pageHtml = $pageHtml.Replace('{{FAQ_ACCORDION_HTML}}', $accordionsHtml)

    $outPath = Join-Path $workspace ("city-" + $slug + ".html")
    [System.IO.File]::WriteAllText($outPath, $pageHtml, $utf8NoBom)
    Write-Host ("Rendered: city-" + $slug + ".html")
}

Write-Host "Done generating all 16 city pages!"
