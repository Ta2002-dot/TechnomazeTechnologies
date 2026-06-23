$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$sourcePath = 'C:\Users\Tanatswa Bhasera\OneDrive\Documents\TechnomazeTechnologies\assets\mylogo.png'
$outputPath = 'C:\Users\Tanatswa Bhasera\OneDrive\Documents\TechnomazeTechnologies\assets\mylogo-enhanced.png'
$previewPath = 'C:\Users\Tanatswa Bhasera\OneDrive\Documents\TechnomazeTechnologies\assets\mylogo-enhanced-preview.png'
$size = 1600

$source = [System.Drawing.Bitmap]::FromFile($sourcePath)

try {
    $enhanced = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($enhanced)
    $imageAttributes = New-Object System.Drawing.Imaging.ImageAttributes
    $colorMatrix = New-Object System.Drawing.Imaging.ColorMatrix
    $colorMatrix.Matrix00 = 1.12
    $colorMatrix.Matrix11 = 1.10
    $colorMatrix.Matrix22 = 1.16
    $colorMatrix.Matrix33 = 1.08
    $colorMatrix.Matrix40 = 0.01
    $colorMatrix.Matrix41 = 0.01
    $colorMatrix.Matrix42 = 0.01
    $colorMatrix.Matrix44 = 1.0

    try {
        $graphics.Clear([System.Drawing.Color]::Transparent)
        $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $imageAttributes.SetColorMatrix($colorMatrix)
        $destinationRect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
        $graphics.DrawImage(
            $source,
            $destinationRect,
            0,
            0,
            $source.Width,
            $source.Height,
            [System.Drawing.GraphicsUnit]::Pixel,
            $imageAttributes
        )
    }
    finally {
        $imageAttributes.Dispose()
        $graphics.Dispose()
    }

    $enhanced.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)

    $preview = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $previewGraphics = [System.Drawing.Graphics]::FromImage($preview)

    try {
        $previewGraphics.Clear([System.Drawing.Color]::FromArgb(255, 7, 14, 24))
        $previewGraphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $previewGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $previewGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $previewGraphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $previewGraphics.DrawImage($enhanced, 0, 0, $size, $size)
    }
    finally {
        $previewGraphics.Dispose()
    }

    $preview.Save($previewPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $preview.Dispose()
    $enhanced.Dispose()
}
finally {
    $source.Dispose()
}
