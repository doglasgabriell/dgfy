<x-mail::message>
# Olá, {{ $name }}!

Sua conta no **DGFY** foi criada com sucesso

<x-mail::button :url="config('app.url')">
Acessar o DGFY
</x-mail::button>

Obrigado,<br>
{{ config('app.name') }}
</x-mail::message>