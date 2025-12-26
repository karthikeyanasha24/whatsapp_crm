import { useState } from 'react';
import { Search, Send, Phone, MoreVertical, Check, CheckCheck } from 'lucide-react';
import { Message, Contact } from '../../types';

interface MessagesProps {
  messages: Message[];
  contacts: Contact[];
}

export default function Messages({ messages, contacts }: MessagesProps) {
  const [selectedContact, setSelectedContact] = useState<string | null>(contacts[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  const selectedContactData = contacts.find(c => c.id === selectedContact);
  const contactMessages = messages.filter(m => m.contactId === selectedContact);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'read':
        return <CheckCheck className="h-4 w-4 text-blue-600" />;
      case 'delivered':
        return <CheckCheck className="h-4 w-4 text-gray-400" />;
      case 'sent':
        return <Check className="h-4 w-4 text-gray-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-gray-50">
      <div className="w-full lg:w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold mb-3">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setSelectedContact(contact.id)}
              className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                selectedContact === contact.id ? 'bg-emerald-50' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-medium flex-shrink-0">
                  {contact.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
                    {contact.lastMessageTime && (
                      <span className="text-xs text-gray-500">
                        {new Date(contact.lastMessageTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate">{contact.lastMessage || contact.phone}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedContactData ? (
        <div className="flex-1 flex flex-col bg-gray-50">
          <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-medium">
                {selectedContactData.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{selectedContactData.name}</h2>
                <p className="text-sm text-gray-500">{selectedContactData.phone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Phone className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {contactMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'incoming' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs sm:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                    message.type === 'incoming'
                      ? 'bg-white border border-gray-200'
                      : message.type === 'auto-reply'
                      ? 'bg-emerald-100 border border-emerald-200'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  {message.type === 'auto-reply' && (
                    <div className="text-xs text-emerald-700 mb-1 font-medium">Auto-reply</div>
                  )}
                  <p className={`text-sm ${message.type === 'incoming' || message.type === 'auto-reply' ? 'text-gray-900' : 'text-white'}`}>
                    {message.message}
                  </p>
                  <div className="flex items-center justify-end space-x-1 mt-1">
                    <span className={`text-xs ${message.type === 'incoming' || message.type === 'auto-reply' ? 'text-gray-500' : 'text-white opacity-75'}`}>
                      {new Date(message.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {message.type !== 'incoming' && getStatusIcon(message.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && messageInput.trim()) {
                    setMessageInput('');
                  }
                }}
              />
              <button
                className="bg-emerald-600 text-white p-3 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
                disabled={!messageInput.trim()}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Select a contact to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
}
