import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const lastResponseRef = useRef(null);

  // Static content for buttons
  const staticContent = {
    product: {
      type: "products",
      title: "PRODUCTS",
      sections: [
        {
          heading: "CXO MAP",
          body: "A web/native platform that automates security audits with AI-driven precision boosting efficiency by up to 90% and supporting real-time oversight through a dynamic CISO dashboard."
        },
        {
          heading: "CXO RISK",
          body: "Advanced risk assessment and management platform that identifies vulnerabilities and provides comprehensive risk analysis."
        },
        {
          heading: "CXO TRAINING",
          body: "Interactive training modules designed to enhance cybersecurity awareness and skills across organizational levels."
        },
        {
          heading: "SOC CENTRAL",
          body: "Centralized security operations center that provides 24/7 monitoring, threat detection, and incident response."
        }
      ]
    },
    address: {
      type: "address",
      regions: [
        {
          flag: "🇨🇦",
          title: "Canada Region",
          address: "1, Dundas Street West Suites 2500,\nToronto, ON, M5G 1Z3"
        },
        {
          flag: "🇮🇳",
          title: "India Region",
          address: "406, Manthan Apartment,\nAbove Central Bank of India,\nGujarat Gas Circle, Adajan,\nSurat- 395009"
        }
      ]
    },
    support: {
      type: "contact",
      phones: [
        { flag: "🇨🇦", number: "+1-437-500-4194" },
        { flag: "🇨🇦", number: "+1-437-782-3696" },
        { flag: "🇮🇳", number: "+91-7096022911" }
      ],
      emails: [
        "support@cybersecurityumbrella.com",
        "hr@cybersecurityumbrella.com"
      ]
    },
    contact: {
      type: "contact",
      phones: [
        {
          flag: "🇨🇦",
          number: "+1-437-500-4194"
        },
        {
          flag: "🇨🇦",
          number: "+1-437-782-3696"
        },
        {
          flag: "🇮🇳",
          number: "+91-7096022911"
        }
      ],
      emails: [
        "support@cybersecurityumbrella.com",
        "hr@cybersecurityumbrella.com"
      ]
    },
    services: {
      type: "services",
      title: "SERVICES",
      sections: [
        {
          heading: "Advisory & Assurance",
          body: "We help organizations enhance cybersecurity through expert guidance, strong governance, and continuous risk-based improvement."
        },
        {
          heading: "Assessment & Review",
          body: "We assess and identify security gaps in mobile apps, cloud, and APIs, strengthening defenses against threats like phishing and smishing through risk-aligned reviews and best practices."
        },
        {
          heading: "Automation & Development",
          body: "We enable smart security transformation using AI, automation, and secure development to deliver fast, scalable, and resilient solutions against evolving threats."
        },
        {
          heading: "Cyber-SOC",
          body: "We operate a modern Cyber-SOC that unifies endpoint, cloud, and network security for real-time threat detection, response, and protection against zero-day exploits."
        },
        {
          heading: "Training & Awareness",
          body: "We build a security-first culture through phishing simulations, focused training, and real-time insights to keep employees and stakeholders informed and vigilant."
        }
      ]
    }
  };

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    // Only scroll if there's a response message
    if (lastResponseRef.current) {
      scrollToResponse(lastResponseRef.current);
    } else {
      scrollToBottom();
    }
  }, [messages]);

  const scrollToBottom = () => {
    // First try to scroll to the last response if it exists
    if (lastResponseRef.current) {
      setTimeout(() => {
        lastResponseRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    } else if (messagesEndRef.current) {
      setTimeout(() => {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 50);
    }
  };

  const scrollToResponse = (element) => {
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  // Initialize chat with greeting message and buttons
  useEffect(() => {
    setTimeout(() => {
      setMessages([
        {
          id: 1,
          text: "Hello! How are you today?",
          sender: "bot",
          timestamp: new Date()
        },
        {
          id: 2,
          type: "buttons",
          buttons: [
            { id: "product", label: "Products" },
            { id: "address", label: "Address" },
            { id: "contact", label: "Contact Us" },
            { id: "services", label: "Services" },
            { id: "support", label: "Support" }
          ],
          sender: "bot",
          timestamp: new Date()
        }
      ]);
    }, 500);
  }, []);

  // Function to create button message
  const createButtonMessage = () => {
    return {
      id: Date.now(),
      type: "buttons",
      buttons: [
        { id: "product", label: "Products" },
        { id: "address", label: "Address" },
        { id: "contact", label: "Contact Us" },
        { id: "services", label: "Services" },
        { id: "support", label: "Support" }
      ],
      sender: "bot",
      timestamp: new Date()
    };
  };

  const handleButtonClick = (buttonId) => {
    // Handle contact button click - redirect to contact page
    if (buttonId === "contact") {
      window.open("https://www.cybersecurityumbrella.com/#/contact", "_blank");
      return;
    }
    
    let responseData = null;
    
    switch(buttonId) {
      case "product":
        responseData = { type: "products", content: staticContent.product };
        break;
      case "address":
        responseData = { type: "address", content: staticContent.address };
        break;
      case "services":
        responseData = { type: "services", content: staticContent.services };
        break;
      case "support":
        responseData = { type: "contact", content: staticContent.support };
        break;
      default:
        responseData = { type: "text", content: "I'm sorry, I didn't understand that." };
    }
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      text: buttonId === "address" ? "Address" : buttonId === "contact" ? "Contact Us (Redirecting to website)" : buttonId === "services" ? "Services" : buttonId === "product" ? "Products" : buttonId === "support" ? "Support" : buttonId,
      sender: "user",
      timestamp: new Date()
    };
    
    // Add bot response with a unique ID for scrolling
    const responseId = Date.now() + 1;
    const botResponse = {
      id: responseId,
      ...responseData,
      sender: "bot",
      timestamp: new Date()
    };
    
    // Add follow-up message "How can I help you?" with buttons
    const followUpMessage = {
      id: Date.now() + 2,
      text: "How can I help you?",
      sender: "bot",
      timestamp: new Date()
    };
    
    const buttonMessage = createButtonMessage();
    
    setMessages(prev => [...prev, userMessage, botResponse, followUpMessage, buttonMessage]);
    
    // Scroll to show the response immediately and smoothly after DOM update
    setTimeout(() => {
      const responseElement = document.querySelector(`[data-response-id="${responseId}"]`);
      if (responseElement) {
        // Scroll to center the response in view
        responseElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        });
      } else {
        scrollToBottom();
      }
    }, 200);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    
    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Simple bot response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: "Thanks for your message. How else can I assist you?",
        sender: "bot",
        timestamp: new Date()
      };
      
      const buttonMessage = createButtonMessage();
      setMessages(prev => [...prev, botResponse, buttonMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {!isOpen && (
        <>
          <button
            className="chat-launcher"
            aria-label="Open Nova Assistant"
            onClick={() => setIsOpen(true)}
          >
            🤖
          </button>
          <div className="chat-launcher-label">Hey! I am CSU Assistant..</div>
        </>
      )}
      {isOpen && (
      <div className="app">
        <div className="chat-container">
        <div className="chat-header">
          <h1>🤖 Cybersecurity Umbrella Assistant</h1>
          <button
            className="chat-minimize"
            aria-label="Minimize chat"
            onClick={() => setIsOpen(false)}
          >
            X
          </button>
        </div>
        <div className="chat-messages" ref={messagesContainerRef}>
          {messages.map((message) => {
            // Check if this is a bot response (not buttons, not text-only)
            const isResponse = message.sender === "bot" && 
              (message.type === "address" || message.type === "contact" || 
               message.type === "services" || message.type === "products");
            
            return (
            <div 
              key={message.id} 
              className={`message ${message.sender} ${isResponse ? 'response-message' : ''}`}
              data-response-id={isResponse ? message.id : undefined}
              ref={isResponse ? (el) => {
                if (el) {
                  lastResponseRef.current = el;
                }
              } : null}
            >
              {message.type === "buttons" ? (
                <div className="button-container">
                  {message.buttons.map((button) => (
                    <button
                      key={button.id}
                      className="chat-button"
                      onClick={() => handleButtonClick(button.id)}
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              ) : message.type === "address" ? (
                <div className="message-content address-content">
                  {message.content.regions.map((region, regionIndex) => (
                    <div key={regionIndex} className="address-section">
                      <div className="address-header">
                        <span className="address-flag">{region.flag}</span>
                        <span className="address-title">{region.title}</span>
                      </div>
                      <div className="address-details">
                        {region.address.split('\n').map((line, lineIndex) => (
                          <p key={lineIndex}>{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : message.type === "contact" ? (
                <div className="message-content contact-content">
                  <div className="contact-section">
                    <div className="contact-header">Phone Numbers</div>
                    <div className="contact-phones">
                      {message.content.phones.map((phone, phoneIndex) => (
                        <div key={phoneIndex} className="contact-item">
                          <span className="contact-flag">{phone.flag}</span>
                          <span className="contact-number">{phone.number}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="contact-section">
                    <div className="contact-header">Email Addresses</div>
                    <div className="contact-emails">
                      {message.content.emails.map((email, emailIndex) => (
                        <div key={emailIndex} className="contact-item">
                          <span className="contact-email">{email}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : message.type === "services" ? (
                <div className="message-content services-content">
                  <div className="services-section">
                    <div className="services-header">{message.content.title}</div>
                    <div className="services-list">
                      {message.content.sections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="service-item">
                          <div className="service-name">{section.heading}</div>
                          <div className="service-description">{section.body}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : message.type === "products" ? (
                <div className="message-content products-content">
                  <div className="services-section">
                    <div className="services-header">{message.content.title}</div>
                    <div className="services-list">
                      {message.content.sections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="service-item">
                          <div className="service-name">{section.heading}</div>
                          <div className="service-description">{section.body}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="message-content">
                  {(() => {
                    const text = message.text || (message.type === "text" ? message.content : "");
                    return text ? text.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    )) : null;
                  })()}
                </div>
              )}
              <div className="timestamp">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          );
          })}
          <div ref={messagesEndRef} />
        </div>
        <div className="chat-input">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
        </div>
      </div>
      )}
    </>
  );
};

export default App;