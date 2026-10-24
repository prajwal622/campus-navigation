$path = "D:\PROJECT\campus navigation\src\styles\main.css"
$f = Get-Content -Path $path -Encoding UTF8
Write-Host ("Total lines: " + $f.Count.ToString())
$n = $f[0..223]
$n | Set-Content -Path $path -Encoding UTF8
Write-Host ("Saved " + $n.Count.ToString() + " lines")
