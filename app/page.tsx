"use client";

import React, { useState, useEffect } from 'react';

/**
 * mishTee Delivery Mitra - Mobile Dashboard
 * Developed as a single-file Next.js (App Router) component.
 */
export default function DeliveryDashboard() {
  const [isPulsing, setIsPulsing] = useState(true);

  // Simulation of the pulsing green dot animation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPulsing((prev) => !prev);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // Inline Style Definitions
  const styles = {
    wrapper: {
      backgroundColor: '#f0f2f5',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    container: {
      width: '100%',
      maxWidth: '500px',
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column' as const,
      position: 'relative' as const,
      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
    },
    header: {
      padding: '40px 20px 20px 20px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      textAlign: 'center' as const,
    },
    logo: {
      width: '80px',
      height: 'auto',
      marginBottom: '12px',
    },
    title: {
      color: '#FF6B00', // mishTee Orange
      fontSize: '22px',
      fontWeight: '800',
      margin: '0 0 12px 0',
      letterSpacing: '-0.5px',
    },
    statusContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#F2F9F4',
      padding: '6px 16px',
      borderRadius: '20px',
      border: '1px solid #D1E7DD',
    },
    pulseDot: {
      width: '10px',
      height: '10px',
      backgroundColor: '#28a745',
      borderRadius: '50%',
      opacity: isPulsing ? 1 : 0.3,
      transition: 'opacity 0.4s ease-in-out',
      boxShadow: isPulsing ? '0 0 8px #28a745' : 'none',
    },
    statusText: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#14532D',
    },
    mainContent: {
      padding: '0 20px',
      flex: 1,
    },
    taskCard: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      marginTop: '20px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
      border: '1px solid #f0f0f0',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px',
    },
    cardLabel: {
      fontSize: '12px',
      fontWeight: '700',
      color: '#888',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
    },
    taskTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#1a1a1a',
      margin: '4px 0',
    },
    address: {
      fontSize: '15px',
      color: '#666',
      lineHeight: '1.4',
    },
    button: {
      margin: '20px',
      backgroundColor: '#FF6B00',
      color: '#ffffff',
      border: 'none',
      borderRadius: '14px',
      padding: '20px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      boxShadow: '0 6px 20px rgba(255, 107, 0, 0.3)',
      transition: 'transform 0.1s active',
      textAlign: 'center' as const,
      textDecoration: 'none',
    },
    footer: {
      textAlign: 'center' as const,
      padding: '20px',
      fontSize: '12px',
      color: '#ccc',
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* Top Section */}
        <header style={styles.header}>
          <img 
            src="https://raw.githubusercontent.com/sudhir-voleti/mishtee-magic/main/mishTee_logo.png" 
            alt="mishTee Logo" 
            style={styles.logo} 
          />
          <h1 style={styles.title}>mishTee Delivery Mitra</h1>
          <div style={styles.statusContainer}>
            <div style={styles.pulseDot} />
            <span style={styles.statusText}>Agent Online</span>
          </div>
        </header>

        {/* Task Section */}
        <main style={styles.mainContent}>
          <div style={styles.taskCard}>
            <span style={styles.cardLabel}>Active Task</span>
            <div style={styles.taskTitle}>Deliver to: Arjun Mehta</div>
            <div style={styles.address}>
              702, Blue Bell Towers, <br />
              Central Park Avenue, Mumbai
            </div>
            <div style={{ marginTop: '15px', borderTop: '1px solid #f5f5f5', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span>Items: <strong>2x Classic Box</strong></span>
              <span style={{ color: '#FF6B00', fontWeight: 'bold' }}>Prepaid</span>
            </div>
          </div>
        </main>

        {/* Action Button */}
        <button 
          style={styles.button}
          onClick={() => window.open('https://maps.google.com', '_blank')}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          Start Navigation
        </button>

        <footer style={styles.footer}>
          © 2024 mishTee Magic Technologies
        </footer>
      </div>
    </div>
  );
}
