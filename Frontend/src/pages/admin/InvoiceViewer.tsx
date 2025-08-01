import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { adminProductService } from '@/service/adminService';

const InvoiceViewer = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        setLoading(true);
        // Generate and open PDF directly in the browser
        const response = await adminProductService.generateOrderInvoice(id);
        
        // Create a blob from the PDF data and open it
        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        
        // Open the PDF in a new window
        window.open(url, '_self');
      } catch (err) {
        console.error('Failed to load invoice:', err);
        setError('Failed to generate invoice. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInvoice();
    }
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center">Generating invoice...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  return null; // We don't need to render anything as PDF opens in the window
};

export default InvoiceViewer;