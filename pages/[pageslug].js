import React from "react";
import Head from "next/head";
import Link from "next/link";
import { BASEPATH } from "@/config";
import FormSection from "@/components/FormSection";
export default function SinglePageDetails({singlepage}) {
    // console.log(singlepage);
    if (singlepage.data.page !== null) {
        return (
            <>
                <Head>
                    <title>{singlepage.data.page.seo.title}</title>
                    <meta name="description" content={singlepage.data.page.seo.metaDesc} className="yoast-seo-meta-tag" />
                    <meta property="og:locale" content="en_US" className="yoast-seo-meta-tag" />
                    <meta property="og:type" content="article" className="yoast-seo-meta-tag" />
                    <meta property="og:title" content={singlepage.data.page.seo.title} className="yoast-seo-meta-tag" />
                    <meta property="og:description" content={singlepage.data.page.seo.metaDesc} className="yoast-seo-meta-tag" />
                    <meta property="og:url" content={`https://www.vehicletracking.qa/${singlepage.data.page.slug}`} className="yoast-seo-meta-tag" />
                    <meta property="og:site_name" content="Vehicle Tracking" className="yoast-seo-meta-tag" />
                    <meta name="twitter:card" content="summary" />
                    <link rel="stylesheet" href={`https://wp.vehicletracking.qa/wp-content/uploads/elementor/css/post-${singlepage?.data?.page?.pageId}.css`}media="all"/>
                </Head>
    
                <div className='section banner-section' id="innerpagesbanner" style={{background: `url(/images/parallaximg2.webp) no-repeat left -100px`, backgroundSize: `cover`}}>
                    <div className='container'>
                        <div className='row'>
                            <div className='col-lg-12'>
                                <h1 className="text-center" dangerouslySetInnerHTML={{__html: `${singlepage.data.page.title}`}}></h1>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="innerpages-contentsdata">
                    {singlepage.data.page.content !== null &&
                        <div dangerouslySetInnerHTML={{__html: `${singlepage.data.page.content}`}}></div>
                    }
                </div>
                <FormSection/>
            </>
        )
    }
    else {
        return (
            <>
                <Head>
                    <title>404 Error - Page not found</title>
                    <meta name="description" content='404 no page found' />
                </Head>
                <div className='section banner-section' id="innerpagesbanner" style={{background: `url(/images/parallaximg2.webp) no-repeat left -100px`, backgroundSize: `cover`}}>
                    <div className='container'>
                        <div className='row'>
                            <div className='col-lg-12'>
                                <h1 className="text-center">404 Error <br /> <small className="fw-normal">Page not found</small></h1>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}



export async function getStaticPaths() {
    const pagesres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query PagesDataQuery {
                pages(first: 200) {
                  nodes {
                    pageId
                    title
                    slug
                  }
                }
              }
            `
        })
    });

    const pagesdata = await pagesres.json();

    const paths = pagesdata.data.pages.nodes.map((page) => ({
        params: { pageslug: page.slug },
    }));
    return { paths: [...paths], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
    
    const pagesres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query SinglePageDataQuery {
                page(id: "${params.pageslug}", idType: URI) {
                  pageId
                  slug
                  title
                  seo {
                    title
                    metaDesc
                  }
                  content
                }
              }
            `
        })
    });
    const singlepage = await pagesres.json();

    return {
        props: {
            singlepage,
            isSingleDetailedPage: true
        },
        revalidate: 10,
    }
}