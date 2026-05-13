import React, { useEffect, useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaCalendarAlt,
    FaTag,
} from "react-icons/fa";

import "../style/UserBlogDetails.css";

import { getBlogDetails } from "../services/blogServices";

import { url } from "../services/api";

export default function BlogDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);

    const [loading, setLoading] = useState(true);

    // FETCH BLOG DETAILS

    const fetchBlogDetails = async () => {

        try {

            const data = await getBlogDetails(id);

            setBlog(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchBlogDetails();

    }, [id]);

    // LOADING

    if (loading) {

        return (
            <div className="user-blog-details-loading">
                Loading Blog Details...
            </div>
        );
    }

    // BLOG NOT FOUND

    if (!blog) {

        return (
            <div className="user-blog-details-loading">
                Blog Not Found
            </div>
        );
    }

    return (

        <div className="user-blog-details-page">

            {/* BACK BUTTON */}

            <button
                className="user-blog-back-btn"
                onClick={() => navigate(-1)}
            >

                <FaArrowLeft />

                Back

            </button>

            {/* HERO IMAGE */}

            <div className="user-blog-details-image">

                <img
                    src={`${url}/${blog.blogImage}`}
                    alt={blog.title}
                />

            </div>

            {/* CONTENT */}

            <div className="user-blog-details-content">

                {/* CATEGORY */}

                <div className="user-blog-details-category">

                    <FaTag />

                    {
                        blog.category || "General"
                    }

                </div>

                {/* TITLE */}

                <h1>
                    {blog.title}
                </h1>

                {/* DATE */}

                <div className="user-blog-details-date">

                    <FaCalendarAlt />

                    {
                        blog.createdDate
                            ? new Date(
                                blog.createdDate
                            ).toLocaleDateString()
                            : "N/A"
                    }

                </div>

                {/* SHORT DESCRIPTION */}

                <div className="user-blog-short-description">

                    {
                        blog.shortDescription
                    }

                </div>

                {/* VIDEO */}

                {
                    blog.blogVideo && (

                        <div className="user-blog-video">

                            <video
                                controls
                                width="100%"
                            >

                                <source
                                    src={`${url}/${blog.blogVideo}`}
                                />

                            </video>

                        </div>
                    )
                }

                {/* DESCRIPTION */}

                <div className="user-blog-description">

                    {
                        blog.description
                            ?.split("\n")
                            .map((item, index) => (

                                <p key={index}>
                                    {item}
                                </p>

                            ))
                    }

                </div>

                {/* TAGS */}

                {
                    blog.tags && (

                        <div className="user-blog-tags">

                            {
                                blog.tags
                                    .split(",")
                                    .map((tag, index) => (

                                        <span key={index}>

                                            #{tag.trim()}

                                        </span>

                                    ))
                            }

                        </div>
                    )
                }

            </div>

        </div>
    );
}