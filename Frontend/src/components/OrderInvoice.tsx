// import React from 'react';
// import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';

// // Create styles
// const styles = StyleSheet.create({
//   page: {
//     padding: 40,
//     fontSize: 12,
//   },
//   header: {
//     flexDirection: 'row',
//     marginBottom: 20,
//     justifyContent: 'space-between',
//     borderBottom: '1 solid #eaeaea',
//     paddingBottom: 10,
//   },
//   logo: {
//     width: 50,
//     height: 50,
//   },
//   companyName: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#222f3e',
//   },
//   companyDetails: {
//     fontSize: 10,
//     color: '#555',
//   },
//   title: {
//     fontSize: 20,
//     marginBottom: 20,
//     textAlign: 'center',
//     color: '#222f3e',
//   },
//   section: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginBottom: 5,
//     color: '#222f3e',
//     backgroundColor: '#f5f6fa',
//     padding: 5,
//   },
//   table: {
//     display: 'flex',
//     width: 'auto',
//     borderStyle: 'solid',
//     borderColor: '#eaeaea',
//     borderWidth: 1,
//     borderRightWidth: 0,
//     borderBottomWidth: 0,
//   },
//   tableRow: {
//     flexDirection: 'row',
//   },
//   tableColHeader: {
//     backgroundColor: '#f5f6fa',
//     borderStyle: 'solid',
//     borderColor: '#eaeaea',
//     borderBottomWidth: 1,
//     borderRightWidth: 1,
//     padding: 5,
//     fontWeight: 'bold',
//     flex: 1,
//   },
//   tableCol: {
//     borderStyle: 'solid',
//     borderColor: '#eaeaea',
//     borderBottomWidth: 1,
//     borderRightWidth: 1,
//     padding: 5,
//     flex: 1,
//   },
//   summary: {
//     marginTop: 20,
//     borderTop: '1 solid #eaeaea',
//     paddingTop: 10,
//   },
//   summaryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 5,
//   },
//   bold: {
//     fontWeight: 'bold',
//   },
//   footer: {
//     position: 'absolute',
//     bottom: 30,
//     left: 40,
//     right: 40,
//     borderTopWidth: 1,
//     borderTopColor: '#eaeaea',
//     paddingTop: 10,
//     fontSize: 10,
//     textAlign: 'center',
//     color: '#555',
//   },
//   metadata: {
//     fontSize: 10,
//     color: '#555',
//     marginBottom: 5,
//   },
//   detailsSection: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   detailsColumn: {
//     width: '45%',
//   },
// });

// // Fixed function with correct option types
// const formatDate = (dateString) => {
//   const date = new Date(dateString);
//   // Simple formatting without toLocaleDateString to avoid type errors
//   const day = date.getDate();
//   const month = date.toLocaleString('default', { month: 'long' });
//   const year = date.getFullYear();
//   return `${month} ${day}, ${year}`;
// };

// const OrderInvoice = ({ order }) => (
//   <Document>
//     <Page size="A4" style={styles.page}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.companyName}>Nexlink</Text>
//           <Text style={styles.companyDetails}>Lanka PC Builder</Text>
//           <Text style={styles.companyDetails}>123 Main St, Colombo, Sri Lanka</Text>
//           <Text style={styles.companyDetails}>077 803 2973 | support@nexlink.lk</Text>
//         </View>
//       </View>

//       {/* Invoice Title */}
//       <Text style={styles.title}>INVOICE</Text>

//       {/* Metadata */}
//       <View style={styles.metadata}>
//         <Text>Invoice #: {order._id}</Text>
//         <Text>Date: {formatDate(order.createdAt)}</Text>
//         <Text>Payment Method: {order.paymentMethod}</Text>
//       </View>

//       {/* Customer and Shipping Details */}
//       <View style={styles.detailsSection}>
//         <View style={styles.detailsColumn}>
//           <Text style={styles.sectionTitle}>Customer Details</Text>
//           <Text>Name: {order.user.name}</Text>
//           <Text>Email: {order.user.email}</Text>
//         </View>

//         <View style={styles.detailsColumn}>
//           <Text style={styles.sectionTitle}>Shipping Address</Text>
//           <Text>{order.shippingAddress.address}</Text>
//           <Text>{order.shippingAddress.city}, {order.shippingAddress.province}</Text>
//           <Text>{order.shippingAddress.postalCode}</Text>
//           <Text>Phone: {order.shippingAddress.phone}</Text>
//         </View>
//       </View>

//       {/* Items */}
//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Order Items</Text>
//         <View style={styles.table}>
//           {/* Header */}
//           <View style={styles.tableRow}>
//             <Text style={[styles.tableColHeader, { flex: 3 }]}>Item</Text>
//             <Text style={styles.tableColHeader}>Qty</Text>
//             <Text style={styles.tableColHeader}>Price</Text>
//             <Text style={styles.tableColHeader}>Total</Text>
//           </View>

//           {/* Items */}
//           {order.orderItems.map((item, index) => (
//             <View style={styles.tableRow} key={index}>
//               <Text style={[styles.tableCol, { flex: 3 }]}>{item.name}</Text>
//               <Text style={styles.tableCol}>{item.qty}</Text>
//               <Text style={styles.tableCol}>LKR {item.price.toLocaleString()}</Text>
//               <Text style={styles.tableCol}>LKR {(item.qty * item.price).toLocaleString()}</Text>
//             </View>
//           ))}
//         </View>
//       </View>

//       {/* Summary */}
//       <View style={styles.summary}>
//         <View style={styles.summaryRow}>
//           <Text>Items Subtotal:</Text>
//           <Text>LKR {order.itemsPrice.toLocaleString()}</Text>
//         </View>
//         <View style={styles.summaryRow}>
//           <Text>Shipping:</Text>
//           <Text>LKR {order.shippingPrice.toLocaleString()}</Text>
//         </View>
//         <View style={styles.summaryRow}>
//           <Text>Tax:</Text>
//           <Text>LKR {order.taxPrice.toLocaleString()}</Text>
//         </View>
//         <View style={[styles.summaryRow, styles.bold]}>
//           <Text>Total:</Text>
//           <Text>LKR {order.totalPrice.toLocaleString()}</Text>
//         </View>
//       </View>

//       {/* Footer */}
//       <View style={styles.footer}>
//         <Text>Thank you for shopping with Nexlink!</Text>
//         <Text>If you have any questions, please contact our customer support.</Text>
//       </View>
//     </Page>
//   </Document>
// );

// export default OrderInvoice;