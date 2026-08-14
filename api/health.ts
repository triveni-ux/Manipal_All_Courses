export default function handler(req: any, res: any) {
  res.status(200).json({
    status: 'ok',
    service: 'Marvell Education API',
    timestamp: new Date().toISOString(),
    crm: 'LeadSquared'
  });
}
