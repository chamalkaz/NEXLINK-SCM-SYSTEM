const asyncHandler = require('../utils/asyncHandler');
const Order = require('../models/orderModel');
const PDFDocument = require('pdfkit');
const fs = require('fs');

// @desc    Generate invoice for an order
// @route   GET /api/orders/:id/invoice
// @access  Private/Admin
const generateInvoice = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Check if order is paid
  if (!order.isPaid) {
    res.status(400);
    throw new Error('Cannot generate invoice for unpaid order');
  }

  // Generate invoice number if not already present
  if (!order.invoiceNumber) {
    order.invoiceNumber = `INV-${Date.now().toString().slice(-6)}-${order._id.toString().slice(-4)}`;
    order.invoiceGenerated = true;
    await order.save();
  }

  try {
    // Create PDF document
    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    
    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${order._id}.pdf`);
    
    // Pipe the PDF directly to the response
    doc.pipe(res);
    
    // Debug - add simple content to see if it appears
    doc.fontSize(25).text('INVOICE', { align: 'center' });
    
    // Company header
    doc.fontSize(20).text('Nexlink', { align: 'center' });
    doc.fontSize(10).text('Your trusted PC component supplier', { align: 'center' });
    doc.moveDown(2);
    
    // Invoice details
    doc.fontSize(16).fillColor('#444444').text('INVOICE', { align: 'center' });
    doc.moveDown(0.5);
    
    // Invoice metadata
    doc.fontSize(10).text(`Invoice Number: ${order.invoiceNumber}`);
    doc.text(`Date: ${new Date().toLocaleDateString()}`);
    doc.text(`Order ID: ${order._id}`);
    doc.text(`Order Date: ${new Date(order.createdAt).toLocaleDateString()}`);
    doc.moveDown();
    
    // Add separator line
    doc.strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();
    doc.moveDown();
    
    // Add customer information
    doc.fontSize(14).fillColor('#444444').text('Customer Information:');
    doc.fontSize(10).text(`Name: ${order.user?.name || 'N/A'}`);
    doc.text(`Email: ${order.user?.email || 'N/A'}`);
    doc.text(`Address: ${order.shippingAddress.address}`);
    doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.province} ${order.shippingAddress.postalCode}`);
    doc.text(`Phone: ${order.shippingAddress.phone}`);
    doc.moveDown();
    
    // Add separator line
    doc.strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();
    doc.moveDown();
    
    // Payment information
    doc.fontSize(14).fillColor('#444444').text('Payment Information:');
    doc.fontSize(10).text(`Payment Method: ${order.paymentMethod}`);
    if (order.paymentResult) {
      doc.text(`Payment ID: ${order.paymentResult.id || 'N/A'}`);
      doc.text(`Status: ${order.paymentResult.status || 'Completed'}`);
      doc.text(`Date: ${new Date(order.paidAt).toLocaleDateString()}`);
      if (order.paymentResult.note) {
        doc.text(`Note: ${order.paymentResult.note}`);
      }
    }
    doc.moveDown();
    
    // Add separator line
    doc.strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();
    doc.moveDown();
    
    // Add table header
    const itemTableTop = doc.y + 5;
    const itemTableHeaders = ['Item', 'Quantity', 'Unit Price', 'Amount'];
    const itemTableWidths = [250, 70, 100, 80];
    
    // Draw headers
    let xPos = 50;
    doc.font('Helvetica-Bold').fontSize(10);
    for (let i = 0; i < itemTableHeaders.length; i++) {
      doc.text(itemTableHeaders[i], xPos, itemTableTop);
      xPos += itemTableWidths[i];
    }
    
    // Add items
    doc.font('Helvetica').fontSize(10);
    let itemY = itemTableTop + 20;
    
    // Draw a line below headers
    doc.strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, itemTableTop + 15)
      .lineTo(550, itemTableTop + 15)
      .stroke();
    
    // Fill in the table rows with item data
    let totalAmount = 0;
    for (const item of order.orderItems) {
      const itemTotal = item.qty * item.price;
      totalAmount += itemTotal;
      
      // Reset x position for each row
      xPos = 50;
      
      // Draw name
      doc.text(item.name, xPos, itemY, { width: itemTableWidths[0] - 10 });
      xPos += itemTableWidths[0];
      
      // Draw quantity
      doc.text(item.qty.toString(), xPos, itemY);
      xPos += itemTableWidths[1];
      
      // Draw unit price
      doc.text(`LKR ${item.price.toLocaleString()}`, xPos, itemY);
      xPos += itemTableWidths[2];
      
      // Draw amount
      doc.text(`LKR ${itemTotal.toLocaleString()}`, xPos, itemY);
      
      // Move down for next row
      itemY += 20;
      
      // If we're close to the end of the page, start a new page
      if (itemY > 700) {
        doc.addPage();
        itemY = 50;
      }
    }
    
    // Draw a line below items
    doc.strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, itemY)
      .lineTo(550, itemY)
      .stroke();
    
    // Add totals
    itemY += 20;
    doc.font('Helvetica').fontSize(10);
    
    const totalsX = 450;
    doc.text('Subtotal:', totalsX - 100, itemY);
    doc.text(`LKR ${order.itemsPrice.toLocaleString()}`, totalsX, itemY);
    
    itemY += 20;
    doc.text('Tax:', totalsX - 100, itemY);
    doc.text(`LKR ${order.taxPrice.toLocaleString()}`, totalsX, itemY);
    
    itemY += 20;
    doc.text('Shipping:', totalsX - 100, itemY);
    doc.text(`LKR ${order.shippingPrice.toLocaleString()}`, totalsX, itemY);
    
    // Add grand total
    itemY += 30;
    doc.font('Helvetica-Bold').fontSize(12);
    doc.text('Total:', totalsX - 100, itemY);
    doc.text(`LKR ${order.totalPrice.toLocaleString()}`, totalsX, itemY);
    
    // Add footer
    const footerTop = doc.page.height - 100;
    doc.fontSize(10).font('Helvetica');
    doc.text(
      'Thank you for your business!',
      50,
      footerTop,
      { align: 'center' }
    );
    doc.text(
      'For any questions regarding this invoice, please contact support@lankapcbuilder.com',
      50,
      footerTop + 20,
      { align: 'center' }
    );
    
    // Add a note at the bottom
    doc.text(
      `Invoice generated on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      50, 
      doc.page.height - 50,
      { align: 'center', fontSize: 8, color: '#777777' }
    );
    
    // Important: Finalize the PDF - make sure this is only called once
    // after all content is added
    doc.end();
    
    console.log(`Invoice generated successfully for order ${order._id}`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).json({ message: 'Failed to generate invoice' });
  }
});

module.exports = {
  generateInvoice
};