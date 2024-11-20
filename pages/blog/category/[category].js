import React, {useState, useEffect} from "react";
import Head from "next/head";
import Link from "next/link";
import BlogRightSidebar from "../../../components/blog/BlogRightSidebar";
import BlogLeftSidebar from "../../../components/blog/BlogLeftSidebar";
import BlogRecentPostsContent from "../../../components/blog/BlogRecentPostsContent";
import ArticleBlogCard from "../../../components/blog/ArticleBlogCard";
import dateFormat from 'dateformat';
import { BASEPATH } from "../../../config";

export default function CategoryPage({categorypagedata, recentblogsdata}) {
    return (
        <>
            <Head>
                <title>{categorypagedata.data.category.name}</title>                
                <meta name="description" content="In VehicleTrackingSystem Blog, you will get regular updates regarding our products and services, new announcements, tips, strategies, and more. You can also get into recent trends and developments happening in fleet management, vehicle tracking, and related industries." />
                <link rel="canonical" href={`https://www.vehicletracking.qa/blogs/${categorypagedata.data.category.slug}`} />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={categorypagedata.data.category.name} />
                <meta property="og:description" content="In VehicleTrackingSystem Blog, you will get regular updates regarding our products and services, new announcements, tips, strategies, and more. You can also get into recent trends and developments happening in fleet management, vehicle tracking, and related industries." />
                <meta property="og:url" content={`https://www.vehicletracking.qa/blogs/${categorypagedata.data.category.slug}`} />
                <meta property="og:site_name" content="Vehicle Tracking System" />
                <meta name="twitter:card" content="summary" />
            </Head>

            <main id="cx-blog-main">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-3">
                            <BlogLeftSidebar />
                        </div>
                        <div className="col-lg-6 mb-5">
                            <div className="d-flex align-items-center">
                                <h1 className="mb-4 fs-2" dangerouslySetInnerHTML={{ __html: `${categorypagedata.data.category.name}` }}></h1>
                                <span className="badgenormal ms-auto fw-normal">{categorypagedata.data.category.count} posts</span>
                            </div>
                            <ArticleBlogCard blogData={categorypagedata} />
                        </div>
                        <div className="col-lg-3">
                            <BlogRightSidebar sidebarrecentdata={recentblogsdata} />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export async function getStaticPaths() {
    const postsres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query NewQuery {
                categories(first: 100) {
                  nodes {
                    name
                    count
                    slug
                  }
                }
            }
            `
        })
    });
    const categoryposts = await postsres.json();
    const paths = categoryposts.data.categories.nodes.map((list) => ({
        params: { category: list.slug },
    }));
    return {
        paths,
        fallback: 'blocking',
    };
}

export async function getStaticProps({ params }) {
    // category data
    const catres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query NewQuery {
                category(idType: SLUG, id: "${params.category}") {
                  count
                  slug
                  posts(first: 500) {
                    nodes {
                      title
                      featuredImage {
                        node {
                          sourceUrl
                        }
                      }
                      slug
                      excerpt
                      date
                    }
                  }
                  name
                }
              }
          `
        })
    });

    const categorypagedata = await catres.json();

    // Recent blogs
    const recentblogsres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query RecentPosts {
                posts(first: 5) {
                  nodes {
                    title
                    featuredImage {
                      node {
                        sourceUrl
                      }
                    }
                    slug
                    date
                  }
                }
              }
          `
        })
    });
    const recentblogsdata = await recentblogsres.json();

    return {
        props: {
            categorypagedata,
            recentblogsdata,
        },
        revalidate: 10,
    }
}
