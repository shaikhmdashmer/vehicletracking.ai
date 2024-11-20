import React from "react";
import Link from "next/link";

import FacebookIcon from "./icons/FacebookIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import Map2icon from "./icons/Map2icon";
import PhoneIcon from "./icons/PhoneIcon";
import TwitterIcon from "./icons/TwitterIcon";
import YouTubeIcon from "./icons/YouTubeIcon";
import Card1Icon from './icons/Card1Icon';
import { useRouter } from 'next/router';
import { FaDollarSign, FaEnvelope, FaFileAlt, FaPhone, FaPhotoVideo, FaSignInAlt, FaWhatsapp, FaWindowMaximize} from "react-icons/fa";
import ChatBoot from "@/chatbot/chatboot";
import { FloatingWhatsApp } from "react-floating-whatsapp";

export default function FormSection() {

    const router = useRouter();
    const path = router.asPath

  return (
    <div className="section footerform-section">
    <div className="footerform-sectionbg" style={{ background: `url(/images/contact-img.webp) no-repeat right`, backgroundSize: `cover` }}></div>
    <div className="container">
        <div className="row">
            <div className="col-lg-8">
                <h3 className="text-uppercase mb-4">Contact Us <span className="primarycolor">For Pricing</span></h3>
                <div className="row">
                    <div className="col-lg-6">
                        {/* <h5 className="mb-4">Plazo Trading And Contracting</h5> */}
                        <div className="vt-address-details">
                            <ul>
                            <li><span><Card1Icon /></span>Plazo Trading And Contracting</li>
                            <li><span><Map2icon /></span>4Th Floor, Building No. 62, Muntazah, PO BOX 17876, Doha, Qatar</li>
                            <li><span><PhoneIcon /></span>+97471300388</li>
                            <br/>
                            <li><span><Card1Icon /></span>EFFY SOLUTIONS</li>
                            <li><span><Map2icon /></span> Office No 604, Building 2, Street 882, Zone 26,PO BOX 50145, Doha, Qatar</li>
                           
                            </ul>
                        </div>
                        <div className="mt-5 socialmediaicons-links">
                            <ul>
                                <li>
                                    <a href="https://www.facebook.com/VehicleTrackingQatar/" className="fbicon" target="_blank" rel="noreferrer">
                                        <FacebookIcon />
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.linkedin.com/organization/13266344/admin/updates" className="linkedinicon" target="_blank" rel="noreferrer">
                                        <LinkedinIcon />
                                    </a>
                                </li>
                                <li>
                                    <a href="https://twitter.com/Vehicle1234" className="twittericon" target="_blank" rel="noreferrer">
                                        <TwitterIcon />
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.youtube.com/channel/UCex96sC2L4ZzXpUMy2YApAQ" className="yticon" target="_blank" rel="noreferrer">
                                        <YouTubeIcon />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-6">
                    {/* <ContactForm /> */}
                        

                        
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}
