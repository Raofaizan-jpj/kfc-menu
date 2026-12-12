Get-ChildItem -Filter *.html | ForEach-Object {
    $bytes = [System.IO.File]::ReadAllBytes($_.FullName)
    if ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) {
        Write-Host "$($_.Name): UTF-16 LE"
    } elseif ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
        Write-Host "$($_.Name): UTF-8 BOM"
    } else {
        Write-Host "$($_.Name): UTF-8/ASCII"
    }
}
