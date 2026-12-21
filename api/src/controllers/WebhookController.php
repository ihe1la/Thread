<?php
// Webhook URL fetcher. Deliberately unauthenticated like the rest of
// the lab; whether any URL may be fetched at all is governed by the
// allow_external_fetch security toggle. When enabled there is no
// allowlist or private-IP blocking — that SSRF is the lesson.
class WebhookController {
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
        $data = json_decode(file_get_contents('php://input'), true);
        if (!isset($data['url'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing url']);
            return;
        }
        try {
            $service = new WebhookService($this->security);
            $body = $service->fetchUrl($data['url']);
            echo json_encode([
                'url' => $data['url'],
                // Cap the echo so a huge internal response cannot
                // exhaust memory in the browser; signal is preserved.
                'body' => substr($body, 0, 10000),
            ]);
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(['error' => $e->getMessage()]);
        }
    }
}
