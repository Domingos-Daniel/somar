export default function Home() {
  return (
    <main style={{fontFamily: 'Arial, sans-serif', padding: 32}}>
      <h1>Somar SOAP Service</h1>
      <p>WSDL: <a href="/api/soap?wsdl">/api/soap?wsdl</a></p>
      <p>Endpoint: <code>/api/soap</code> (POST SOAP 1.1)</p>
      <p>Use o README para ver exemplos de teste e instruções para importar no SAP.</p>
    </main>
  )
}
