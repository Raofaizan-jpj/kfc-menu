try {
    $res = Invoke-WebRequest -Uri "https://kfc-menu-orpin.vercel.app/" -UseBasicParsing -Headers @{ "Cache-Control" = "no-cache" }
    Write-Host "Vercel Response Code: $($res.StatusCode)"
    
    if ($res.Content -match '<title>(.*?)</title>') {
        Write-Host "Live Title: $($matches[1])"
    }
    
    if ($res.Content -match '<meta\s+name="description"\s+content="([^"]*)"') {
        Write-Host "Live Description: $($matches[1])"
        Write-Host "Live Desc Length: $($matches[1].Length)"
    }

    # Also test city-dallas.html on Vercel
    $dallas = Invoke-WebRequest -Uri "https://kfc-menu-orpin.vercel.app/city-dallas.html" -UseBasicParsing
    Write-Host "Dallas Page Status: $($dallas.StatusCode)"

    # Also test 404 page on Vercel
    try {
        $four04 = Invoke-WebRequest -Uri "https://kfc-menu-orpin.vercel.app/random-not-found-test" -UseBasicParsing
        Write-Host "404 Route Status: $($four04.StatusCode)"
    } catch {
        Write-Host "404 Route Catch Status: $($_.Exception.Response.StatusCode.value__)"
    }
} catch {
    Write-Host "Error connecting to Vercel: $_"
}
