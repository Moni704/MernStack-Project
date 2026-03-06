import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
    const { user } = useContext(AuthContext);

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1>Dashboard</h1>
            <p>Welcome, {user?.name || 'User'}!</p>

            <div style={{ marginTop: '2rem' }}>
                <h2>Your Account</h2>
                <div style={{
                    backgroundColor: '#f5f5f5',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    marginTop: '1rem'
                }}>
                    <p><strong>Name:</strong> {user?.name}</p>
                    <p><strong>Category:</strong> {user?.category}</p>
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h2>Quick Actions</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem',
                    marginTop: '1rem'
                }}>
                    <div style={{
                        backgroundColor: '#e3f2fd',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}>
                        <h3>Search Contacts</h3>
                        <p>Find and connect with contacts</p>
                    </div>
                    <div style={{
                        backgroundColor: '#f3e5f5',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}>
                        <h3>View Institutes</h3>
                        <p>Browse available institutes</p>
                    </div>
                    <div style={{
                        backgroundColor: '#e8f5e9',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}>
                        <h3>My Applications</h3>
                        <p>Track your applications</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
