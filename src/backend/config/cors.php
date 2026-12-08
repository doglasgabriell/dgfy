<?php

return [

    // Rotas que recebem os headers de CORS
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    // Métodos HTTP permitidos
    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    // Origens (front-ends) permitidas
    'allowed_origins' => [
        'http://localhost:3000',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'https://dgfyfiec.vercel.app'
    ],

    // Alternativa com regex (ex.: qualquer porta no localhost)
    'allowed_origins_patterns' => ['#^https://dgfyfiec.*-doglas\.vercel\.app$#'],

    // Headers que o front pode enviar (Authorization é o do Bearer token)
    'allowed_headers' => ['Content-Type', 'Accept', 'Authorization', 'X-Requested-With'],

    // Headers que o front pode ler na resposta
    'exposed_headers' => [],

    // Tempo (segundos) que o navegador guarda o preflight
    'max_age' => 3600,

    // Só precisa ser true se usar cookies/sessão (SPA com Sanctum por cookie).
    // Com Bearer token, deixe false.
    'supports_credentials' => false,

];
