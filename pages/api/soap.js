import { parseStringPromise } from 'xml2js'
import getRawBody from 'raw-body'
import fs from 'fs'
import path from 'path'

export const config = { api: { bodyParser: false } }
const SOAP_NS = 'http://example.com/soap'

function buildSoapResponse(result) {
  return `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <AddResponse xmlns="${SOAP_NS}">
        <Result>${result}</Result>
      </AddResponse>
    </soap:Body>
  </soap:Envelope>`
}

export default async function handler(req, res) {
  if (req.method === 'GET' && 'wsdl' in req.query) {
    const wsdlPath = path.join(process.cwd(), 'public', 'soap.wsdl')
    const wsdl = fs.readFileSync(wsdlPath, 'utf8')
    res.setHeader('Content-Type', 'text/xml; charset=utf-8')
    res.status(200).send(wsdl)
    return
  }

  if (req.method === 'POST') {
    try {
      const raw = await getRawBody(req, { limit: '1mb' })
      const xml = raw.toString('utf8')
      const parsed = await parseStringPromise(xml, { explicitArray: false, ignoreAttrs: false })

      // Try several ways to find intA and intB
      const env = parsed['soap:Envelope'] || parsed['Envelope'] || parsed
      const body = env?.['soap:Body'] || env?.['Body'] || env

      let intA, intB
      // common case: Body.Add.intA / intB
      try {
        const add = body?.Add || (body && Object.values(body)[0])
        if (add) {
          intA = Number(add.intA ?? add['intA'])
          intB = Number(add.intB ?? add['intB'])
        }
      } catch (e) {
        // ignore
      }

      // fallback: pick first two numbers in XML
      if (isNaN(intA) || isNaN(intB)) {
        const nums = xml.match(/-?\d+(?:\.\d+)?/g) || []
        if (nums.length >= 2) {
          intA = Number(nums[0])
          intB = Number(nums[1])
        }
      }

      if (isNaN(intA) || isNaN(intB)) {
        res.status(400).send('Invalid request: missing intA and intB')
        return
      }

      const sum = intA + intB
      const soap = buildSoapResponse(sum)
      res.setHeader('Content-Type', 'text/xml; charset=utf-8')
      res.status(200).send(soap)
    } catch (err) {
      console.error(err)
      res.status(500).send('Server error')
    }
    return
  }

  res.setHeader('Allow', 'GET, POST')
  res.status(405).end('Method Not Allowed')
}
