import React, {useState, useEffect} from "react";
import Head from "next/head";
import Link from "next/link";
import BlogRightSidebar from "../../components/blog/BlogRightSidebar";
import BlogLeftSidebar from "../../components/blog/BlogLeftSidebar";
import BlogRecentPostsContent from "../../components/blog/BlogRecentPostsContent";
import dateFormat from 'dateformat';
import { BASEPATH } from "../../config";

export default function SinglePost({postsinglepage}) 
{ 

   if(postsinglepage.data.post !== null)
   {

   
    return (
        <>
            <Head>
                <title>{postsinglepage?.data?.post?.title}</title>
                <meta name="description" content={postsinglepage?.data?.post?.seo?.metaDesc} />                
                <link rel="canonical" href={`https://www.vehicletracking.qa/blogs/${postsinglepage?.data?.post?.slug}`} />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={postsinglepage?.data?.post?.title} />
                <meta property="og:description" content={postsinglepage?.data?.post?.seo?.metaDesc} />
                <meta property="og:url" content={`https://www.vehicletracking.qa/blogs/${postsinglepage?.data?.post?.slug}`} />
                <meta property="og:site_name" content="Vehicle Tracking System" />
                <meta name="twitter:card" content="summary" />
            </Head>

            <main id="cx-blog-main">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-3">
                            <BlogLeftSidebar />
                        </div>
                        <div className="col-lg-6 mb-5 mainblogcontentpage">
                            <div className="blog-breadcrumbs mb-5">
                                <ul>
                                    <li><Link href='/'>Home</Link></li>
                                    <li><Link href='/blog'>Blog</Link></li>
                                    <li><Link href={`/blog/category/${postsinglepage?.data?.post?.categories?.nodes[0].slug}`}>{postsinglepage?.data?.post?.categories?.nodes[0].name}</Link></li>
                                </ul>
                            </div>
                            <h1 className="mb-4 text-center" dangerouslySetInnerHTML={{ __html: `${postsinglepage?.data?.post?.title}` }}></h1>
                            <h5 className="mb-4 text-center">{dateFormat(postsinglepage.data.post.date, "mmmm dS, yyyy")}</h5>
                            <div className="mainblogcenteredcontent">
                              <div className="bloginner-imgfeat mb-4">
                                  {postsinglepage.data.post.featuredImage !== null && 
                                      <>
                                          <img src={postsinglepage?.data?.post?.featuredImage?.node?.sourceUrl} alt={postsinglepage?.data?.post?.title} />
                                      </>
                                  }
                              </div>
                              <div dangerouslySetInnerHTML={{ __html: `${postsinglepage?.data?.post?.content}` }}></div>
                            </div>
                        </div>
                        <div className="col-lg-3">
                            <BlogRightSidebar />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
  }else{
    return(
    <>
    <div className="container">
      <div className="text-center">Page Not Found</div>
    </div>
    
    </>)
  }
}

export async function getStaticPaths() {
    const postsres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
          query PostDataQuery {
              posts(first: 500) {
                nodes {
                  title
                  slug
                }
              }
            }
          `
        })
    });
    const allposts = await postsres.json();

    const postspaths = allposts.data.posts.nodes.map((post) => ({
        params: { slug: post.slug },
    }));
    return { paths: [...postspaths], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
    const postres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
          query PostDataQuery {
              post(id: "${params.slug}", idType: SLUG) {
                  title
                  seo {
                    metaDesc
                  }
                  slug
                  author {
                    node {
                      name
                    }
                  }
                  categories {
                    nodes {
                      name
                      slug
                    }
                  }
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                  date
                  content
              }
            }
          `
        })
    });
    const postsinglepage = await postres.json();



    return {
        props: {
            postsinglepage,
            
        },
        revalidate: 10,
    }
}
