# Somar SOAP (Next.js)

Pequeno serviço SOAP (Next.js) que soma 2 números e expõe um WSDL utilizável para importar no SAP.

## Como rodar

1. Instale dependências:

   npm install

2. Inicie em dev:

   npm run dev

O serviço ficará acessível em http://localhost:3000

## Endpoints

- WSDL: http://localhost:3000/api/soap?wsdl
- SOAP endpoint: http://localhost:3000/api/soap (POST, SOAP 1.1)

## Exemplo de request (curl)

curl -X POST http://localhost:3000/api/soap \
  -H "Content-Type: text/xml" \
  -d '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"><soapenv:Body><Add xmlns="http://example.com/soap"><intA>5</intA><intB>7</intB></Add></soapenv:Body></soapenv:Envelope>'

Resposta esperada (SOAP):

<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <AddResponse xmlns="http://example.com/soap">
      <Result>12</Result>
    </AddResponse>
  </soap:Body>
</soap:Envelope>

## Importar no SAP

- No SAP (p.ex. NetWeaver), crie um Web Service Consumer e aponte para a URL do WSDL: `http://<host>:3000/api/soap?wsdl` (ou faça upload do arquivo `soap.wsdl`).
- Se o SAP não consegue acessar seu localhost, use um túnel como `ngrok http 3000` e use a URL pública retornada pelo ngrok no `soap:address` (ou configure o serviço no SAP apontando para a URL pública do ngrok).

Se quiser, eu posso ajudar a gerar uma URL pública de teste (ngrok) ou fornecer um payload de teste para o SAP.
