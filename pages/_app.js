import React, { useEffect } from "react";
import Script from 'next/script';
import NProgress from "nprogress";
import Router from "next/router";
import "bootstrap/dist/css/bootstrap.min.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Layout from "@/components/Layout";
import 'react-phone-input-2/lib/style.css'
import "@/styles/wpchat.css"
import "@/styles/extra.css"
// chatboat css
import "@/styles/chatbot.css"
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";


export default function App({ Component, pageProps }) {
    Router.onRouteChangeStart = url => {
        NProgress.start()
    }
    Router.onRouteChangeComplete = () => NProgress.done()
    Router.onRouteChangeError = () => NProgress.done()

    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");

        // page body class
        document.body.className = pageProps?.isSingleDetailedPage ? `${pageProps?.singlepage?.data?.page?.slug}` : pageProps.isBlogMainPage ? 'blogmainbody' : 'noclass';
        // console.log('BlogPageDetails: ', pageProps);

        //Fixed header scroll code

    });
    return (
        <Layout>

<Script src={`https://www.googletagmanager.com/gtag/js?id=GTM-P8NS5TP`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date()); gtag('config', 'GTM-P8NS5TP');
            `}
      </Script>
      <Script id="Fleet">
                {`   
      (function(c,l,a,r,i,t,y){    
             c[a]=c[a]||function()
             {(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;
                    t.src="https://www.clarity.ms/tag/"+i;      
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y); 
                })
                (window, document, "clarity", "script", "i8wyx34wm0"); 
      `}
            </Script>
            <Component {...pageProps} />

            <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P8NS5TP" height="0" width="0" style={{display: `none`, visibility: `hidden`}}></iframe></noscript>
        </Layout>
    )
}
