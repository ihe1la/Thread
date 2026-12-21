<?php
class ImageService {
    private $uploadsDir;
    private $security;
    
    public function __construct(Security $security) {
        $this->uploadsDir = __DIR__ . '/../uploads/';
        $this->security = $security;
    }
    
    public function createThumbnail($file) {
        $this->security->validateImageUpload($file);
        
        if (!is_dir($this->uploadsDir)) {
            mkdir($this->uploadsDir, 0775, true);
        }
        $source = $file['tmp_name'];
        $filename = uniqid() . '_thumb_' . basename($file['name']);
        $destination = $this->uploadsDir . $filename;

        // SVG is stored raw (that is the lab bug when the toggle allows
        // it) and getimagesize() cannot parse it, so handle it first.
        if ($file['type'] === 'image/svg+xml') {
            move_uploaded_file($file['tmp_name'], $destination);
            return $filename;
        }

        $size = getimagesize($source);
        if ($size === false) {
            throw new Exception('Invalid image data');
        }
        list($width, $height) = $size;
        $thumbWidth = 200;
        $thumbHeight = max(1, (int)floor($height * ($thumbWidth / $width)));
        
        $thumb = imagecreatetruecolor($thumbWidth, $thumbHeight);
        
        switch($file['type']) {
            case 'image/jpeg':
                $source = imagecreatefromjpeg($source);
                break;
            case 'image/png':
                $source = imagecreatefrompng($source);
                break;
            case 'image/gif':
                $source = imagecreatefromgif($source);
                break;
            default:
                throw new Exception('Unsupported image type');
        }
        
        imagecopyresized($thumb, $source, 0, 0, 0, 0, $thumbWidth, $thumbHeight, $width, $height);
        
        switch($file['type']) {
            case 'image/jpeg':
                imagejpeg($thumb, $destination, 85);
                break;
            case 'image/png':
                imagepng($thumb, $destination, 8);
                break;
            case 'image/gif':
                imagegif($thumb, $destination);
                break;
        }
        
        return $filename;
    }
}