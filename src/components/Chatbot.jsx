import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader } from 'lucide-react';

// Knowledge base for the chatbot
const knowledgeBase = {
  'services': {
    keywords: ['services', 'what do you offer', 'offerings', 'solutions'],
    response: `Gagellan offers comprehensive IT and consulting services including:
• IT Services (Business Intelligence, ERP, Enterprise Architecture, Java, Oracle, Content Management, Reporting)
• Consulting Services (By Industry and By Domain)
• Managed Services
• Human Resources Solutions

Which specific service would you like to know more about?`
  },
  'it-services': {
    keywords: ['it services', 'business intelligence', 'erp', 'java', 'oracle', 'enterprise architecture'],
    response: `Our IT Services include:
• Business Intelligence Service - Advanced analytics and reporting solutions
• Content Management Solutions - Multi-channel digital content management
• Enterprise Architecture Solutions - Scalable IT system design
• ERP Solutions - Integrated business operations systems
• Java Technologies - Enterprise Java development
• Oracle Technologies - Database and enterprise applications
• Reporting Technologies - Advanced business intelligence platforms

Would you like details on any specific service?`
  },
  'consulting-services': {
    keywords: ['consulting', 'consulting services', 'by industry', 'by domain'],
    response: `Our Consulting Services are organized in two categories:

By Industry:
Automotive, Banking & Financial Services, Education, Energy, Health & Life Services, Manufacturing, Metals

By Domain:
BPO Services, Change Management, Capital Marketing, Digital Marketing, E-commerce, Financial Management, HR, IT Services, Project Management, Risk Management, Supply Chain, Treasury Management

What industry or domain interests you?`
  },
  'industries': {
    keywords: ['industries', 'banking', 'manufacturing', 'healthcare', 'retail', 'automotive'],
    response: `We serve multiple industries including:
• Banking & Financial Services - IT Excellence for Banking Efficiencies
• Manufacturing - Industry 4.0 solutions
• Healthcare - Clinical and healthcare IT systems
• Retail & E-commerce - Online retail and marketplace solutions
• Automotive - Digital transformation for mobility
• Education - E-Learning and digital transformation
• Telecommunications - Network and communication solutions

Which industry would you like to discuss?`
  },
  'about': {
    keywords: ['about', 'company', 'who are you', 'mission', 'vision'],
    response: `About Gagellan:
We are a global IT and business consulting firm dedicated to transforming businesses through innovative solutions. With offices across multiple continents, we combine offshore efficiency with onsite excellence.

Our Mission: Deliver exceptional IT and consulting services that empower clients to transform their businesses and achieve strategic objectives.

Our Vision: Be the most trusted and innovative IT consulting partner globally.

Service Motto: "Excellence in Execution, Partnership in Success"

Would you like to know more about our values or team?`
  },
  'careers': {
    keywords: ['careers', 'jobs', 'work', 'employment', 'join', 'flexible work'],
    response: `Join Gagellan Careers:
We offer exciting opportunities across:
• IT Services - Developers, Architects, Engineers
• Consulting - Business Analysts, Consultants, Project Managers
• Sales & Business Development
• Human Resources

Benefits:
• Flexible work arrangements and remote options
• Competitive compensation
• Career development and training
• Global team environment
• Inclusive workplace culture

Interested in applying? Visit our careers page or contact our HR team.`
  },
  'contact': {
    keywords: ['contact', 'reach out', 'phone', 'email', 'address', 'help'],
    response: `Contact Gagellan:
We're here to help! You can reach us through:
• Contact Form - Available on our Contact page
• Phone - Check our contact page for regional numbers
• Email - Contact details provided in the footer
• Global Presence - We have offices across multiple regions

Would you like information about any specific location or service?`
  },
  'partners': {
    keywords: ['partners', 'partnership', 'become a partner', 'collaborate'],
    response: `Partnership Opportunities:
We collaborate with strategic partners across:
• Technology Partners - Leading tech vendors and platforms
• Solution Partners - Industry-specific solution providers
• Reseller Partners - System integrators and distribution partners
• Strategic Alliances - Global consultancies and service providers

Partnership Benefits:
• Co-marketing opportunities
• Revenue sharing models
• Technical training
• Dedicated partner support
• Joint go-to-market strategies

Interested in partnering? Contact our partnership team!`
  },
  'clients': {
    keywords: ['clients', 'case studies', 'success stories', 'testimonials'],
    response: `Gagellan Clients:
We're trusted by:
• 200+ Active Clients
• 500+ Completed Projects
• 98% Client Satisfaction Rate
• Average Engagement: 5+ years

Client Base:
• Fortune 500 companies (45+)
• Mid-market organizations (120+)
• Growth-stage startups (80+)

Success Metrics:
• 45% efficiency gains in operations
• $12M+ annual savings for clients
• 300% ROI achieved

Would you like to see specific case studies?`
  },
  'greeting': {
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
    response: `Hello! 👋 Welcome to Gagellan. I'm here to help answer your questions about our services, industries, careers, and more. What would you like to know?`
  },
  'pricing': {
    keywords: ['pricing', 'cost', 'price', 'budget', 'rate'],
    response: `Our IT and consulting services are customized based on your specific needs and requirements. Pricing depends on:
• Scope of project
• Duration of engagement
• Team composition
• Technology stack

For detailed pricing information, please contact our sales team or schedule a consultation.`
  },
  'process': {
    keywords: ['process', 'how does it work', 'methodology', 'approach'],
    response: `Our Implementation Process:
1. Discovery - Understand your requirements and current state
2. Design - Create comprehensive solution architecture
3. Implementation - Deploy solutions with minimal disruption
4. Support - Ongoing optimization and maintenance

We ensure seamless integration and measurable results at every step.`
  }
};

// Function to find matching response
const findResponse = (userMessage) => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Check for greetings and common questions
  for (const [, data] of Object.entries(knowledgeBase)) {
    if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
      return data.response;
    }
  }

  // Default response
  return `I'm not sure about that specific topic. Feel free to ask about our services, industries, careers, pricing, or anything else related to Gagellan. You can also visit our website pages for more detailed information.`;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hello! 👋 Welcome to Gagellan. I'm here to help answer your questions about our services, industries, careers, and more. What would you like to know?`,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = findResponse(inputValue);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-4">
        {/* Chatbot Button - Responsive size */}
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white p-3 sm:p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-125 transition-all duration-300 animate-pulse hover:animate-none"
          title="Open Chat"
        >
          <MessageCircle size={20} className="sm:w-6 sm:h-6" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:right-6 sm:left-auto z-40 w-auto sm:w-96 max-h-[calc(100vh-2rem)] sm:max-h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 bg-white border-2 border-cyan-300 animate-fade-in"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-700 text-white p-3 sm:p-5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className="bg-white/20 p-1.5 sm:p-2 rounded-full backdrop-blur-sm flex-shrink-0">
            <MessageCircle size={18} className="text-white sm:w-5 sm:h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm sm:text-lg leading-tight">Gagellan Assistant</h3>
            <p className="text-xs text-cyan-100 font-medium flex items-center gap-1">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse flex-shrink-0"></span>
              <span className="truncate">Online</span>
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="hover:bg-cyan-500 p-1.5 rounded-lg transition-all duration-200 hover:scale-110 flex-shrink-0"
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-2 sm:space-y-4 bg-gradient-to-b from-cyan-50 to-white">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div
              className={`max-w-sm px-3 sm:px-4 py-2 sm:py-3 rounded-2xl text-xs sm:text-sm shadow-md transition-all duration-200 ${
                message.sender === 'user'
                  ? 'bg-gradient-to-br from-cyan-600 to-cyan-700 text-white rounded-br-none border border-cyan-600'
                  : 'bg-white text-gray-800 rounded-bl-none border-2 border-cyan-300 shadow-sm'
              }`}
            >
              <p className="text-xs sm:text-sm whitespace-pre-wrap">{message.text}</p>
              <span className={`text-xs mt-1 block opacity-60 ${
                message.sender === 'user' ? 'text-cyan-100' : 'text-cyan-600'
              }`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white border-2 border-cyan-300 px-4 py-3 rounded-2xl rounded-bl-none shadow-md">
              <Loader size={18} className="animate-spin text-cyan-600" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSendMessage}
        className="border-t-2 border-cyan-300 bg-white p-2 sm:p-4 flex gap-2 shadow-lg flex-shrink-0"
      >
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Type message..."
          className="flex-1 px-3 py-2 rounded-full text-xs sm:text-sm border-2 border-cyan-300 bg-cyan-50 text-black placeholder-gray-500 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="bg-gradient-to-br from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 disabled:from-cyan-400 disabled:to-cyan-500 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg disabled:shadow-none flex-shrink-0"
        >
          <Send size={16} className="font-bold" />
        </button>
      </form>
    </div>
  );
};

export default Chatbot;



