import { useState, useEffect } from 'react';
import Landing from './components/Landing';
import Layout from './components/Layout';
import Overview from './components/views/Overview';
import Messages from './components/views/Messages';
import Contacts from './components/views/Contacts';
import Templates from './components/views/Templates';
import Invoices from './components/views/Invoices';
import Subscription from './components/views/Subscription';
import Settings from './components/views/Settings';
import { mockUser, mockMessages, mockTemplates, mockInvoices, mockAnalytics } from './data/mockData';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('overview');
  const [contacts, setContacts] = useState<any[]>([]);

  useEffect(() => {
    const testBackend = async () => {
      try {
        const res = await fetch('http://localhost:8000/ping');
        const data = await res.json();
        console.log('Backend response:', data);
      } catch (err) {
        console.error('Error calling backend:', err);
      }
    };

    const loadContacts = async () => {
      try {
        const res = await fetch('http://localhost:8000/contacts');
        const data = await res.json();
        setContacts(data);
      } catch (err) {
        console.error('Error loading contacts:', err);
      }
    };

    testBackend();
    loadContacts();
  }, []);

  if (!isLoggedIn) {
    return <Landing onGetStarted={() => setIsLoggedIn(true)} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'overview':
        return <Overview analytics={mockAnalytics} user={{ ...mockUser, messageLimit: mockUser.plan === 'pro' ? Infinity : mockUser.messageLimit }} />;
      case 'messages':
        return <Messages messages={mockMessages} contacts={contacts} />;
      case 'contacts':
        return (
    <Contacts
      contacts={contacts}
      onContactAdded={(c: any) => setContacts(prev => [...prev, c])}
    />
  );
      case 'templates':
        return <Templates templates={mockTemplates} />;
      case 'invoices':
        return <Invoices invoices={mockInvoices} />;
      case 'subscription':
        return <Subscription currentPlan={mockUser.plan} />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview analytics={mockAnalytics} user={{ ...mockUser, messageLimit: mockUser.plan === 'pro' ? Infinity : mockUser.messageLimit }} />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;
