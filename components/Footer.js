import React from "react";
import Link from "next/link";
import { useState , useEffect } from "react";
import ChatBot from "@/chatbot/chatboot";

import { FloatingWhatsApp } from "react-floating-whatsapp";
export default function Footer() {

    const [isOpen, setIsOpen] = useState(false);

    // Function to toggle chat box visibility
    const toggleChatBox = () => {
      setIsOpen(!isOpen);
    };

    


    


    return (
        <>
           



         
            
              <a href="#" className="back-top-btn"></a>
              {/* <div className="what-set"><a className="whatsapp-icon" href=`https://api.whatsapp.com/send?phone=${userLive?.country_name?.toLowarCase()=='india'?'+97471300388'?''&amp;text= Hi, VehicleTracking Team" target="_blank" rel="noopener noreferrer`><i className="fab fa-whatsapp"></i></a></div> */}
            {/* <div className="what-set"><a className="whatsapp-icon" href={`https://api.whatsapp.com/send?phone=${userLive?.country_name?.toLowerCase() == 'qatar'?"+97471300388":"+918113869000"}&text= Hi, VehicleTracking Team`} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a></div> */}
           
            <div className='chatbot-icon'>
                    <ChatBot/>
             </div>
       
             {/* <div className="Floatwp">
                <FloatingWhatsApp
          phoneNumber="8113869000"
          accountName="Vehicle Tracking"
          avatar="/images/favicon.png"
          statusMessage="Active"
          chatMessage={`Hi There,\nHow can i help you today!`}
             />
      </div> */}

      <div id="whatsapp-chat-widget" className="whatsapp-chat-widget">
        <div id="wa-widget-send-button" onClick={toggleChatBox}>
          <i className="fab fa-whatsapp wa-messenger-svg-whatsapp wh-svg-icon"></i>
        </div>
        {isOpen && (
          <div id="wa-chat-box" className="wa-chat-box show">
            <div className="wa-chat-box-header">
              <img
                className="wa-chat-box-brand bg-light"
                src="/images/favicon.png"
              />
              <div className="wa-chat-box-brand-text">
                <div className="wa-chat-box-brand-name">Vehicle Tracking</div>
                
              </div>
              <div className="wa-chat-bubble-close-btn" onClick={toggleChatBox}>
                <i
                  className="fas fa-times closeicon"
                  style={{ display: "table-row", cursor: "pointer" }}
                ></i>
              </div>
            </div>

            <div className="wa-chat-box-content">
              <div className="wa-chat-box-content-chat">
                <div className="wa-chat-box-content-chat-brand">Vehicle Tracking</div>
                <div className="wa-chat-box-content-chat-welcome">
                  Hi there!
                  <br />
                  How can I help you today?
                </div>
              </div>
            </div>

            <div className="wa-chat-box-send">
              <a
                role="button"
                target="_blank"
                href="https://api.whatsapp.com/send?phone=918113869000&amp;text=Hi, Vehicle Tracking Team"
                title="WhatsApp"
                className="wa-chat-box-content-send-btn"
              >
                <i className="fab fa-whatsapp wa-chat-box-content-send-btn-icon"></i>
                <span className="wa-chat-box-content-send-btn-text">
                  Start Chat
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
     

        </>
    )
}
