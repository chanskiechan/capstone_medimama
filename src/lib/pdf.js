export function drawPreparedBy(doc, y, margin = 36) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let nextY = y;

  if (nextY + 42 > pageHeight - margin) {
    doc.addPage();
    nextY = margin;
  }

  const lineY = nextY + 8;
  doc.setDrawColor(82, 98, 125);
  doc.setLineWidth(0.8);
  doc.line(margin, lineY, margin + 180, lineY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('Prepared by', margin, lineY + 17);

  return lineY + 30;
}
