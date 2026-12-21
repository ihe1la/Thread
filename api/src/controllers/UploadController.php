<?php
// Image upload endpoint. Deliberately unauthenticated like the rest of
// the lab; whether SVG (script-bearing) uploads are accepted is governed
// by the allow_svg_upload security toggle via Security::validateImageUpload.
class UploadController {
    private $db;
    private $security;

    public function __construct(Database $db, Security $security) {
        $this->db = $db;
        $this->security = $security;
    }

    public function handleRequest($method) {
        if ($method !== 'POST') {
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            return;
        }
        if (!isset($_FILES['image'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing image file (multipart field "image")']);
            return;
        }
        try {
            $service = new ImageService($this->security);
            $filename = $service->createThumbnail($_FILES['image']);
            http_response_code(201);
            echo json_encode([
                'filename' => $filename,
                'path' => '/uploads/' . $filename,
            ]);
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(['error' => $e->getMessage()]);
        }
    }
}
