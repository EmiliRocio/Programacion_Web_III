import PDFDocument from 'pdfkit';
import { Habilidad, Oferta, Usuario } from '../models/index.js';

export const generarReportePDF = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuarioId);
    const habilidades = await Habilidad.findAll({ where: { usuarioId: req.usuarioId } });
    const ofertas = await Oferta.findAll({ where: { usuarioId: req.usuarioId } });
    
    const doc = new PDFDocument({ margin: 50 });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=reporte_${usuario.nombre}.pdf`);
    
    doc.pipe(res);
    
    doc.fontSize(20).text('Reporte de Trueque de Habilidades', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`Usuario: ${usuario.nombre}`);
    doc.text(`Email: ${usuario.email}`);
    doc.text(`Universidad: ${usuario.universidad || 'No especificada'}`);
    doc.moveDown();
    
    doc.fontSize(14).text('Mis Habilidades:', { underline: true });
    habilidades.forEach((hab, i) => {
      doc.fontSize(12).text(`${i + 1}. ${hab.nombre} - ${hab.categoria} (${hab.nivel})`);
    });
    doc.moveDown();
    
    doc.fontSize(14).text('Mis Ofertas:', { underline: true });
    ofertas.forEach((of, i) => {
      doc.fontSize(12).text(`${i + 1}. ID: ${of.id} - Estado: ${of.estado}`);
    });
    
    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, mensaje: 'Error al generar PDF' });
  }
};