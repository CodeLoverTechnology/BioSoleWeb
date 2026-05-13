import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {FaArrowRight, FaCalendarAlt, FaTag, } from "react-icons/fa";
import "../style/UserBlog.css";
import { getBlogList } from "../services/blogServices";
import { url } from "../services/api";

export default function BlogList() {

    const navigate = useNavigate();

    const [blogs, setBlogs] = useState([]);

    const [loading, setLoading] = useState(true);

    // FETCH BLOGS

    const fetchBlogs = async () => {

        try {

            const data = await getBlogList("Biosol India");
            setBlogs(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchBlogs();

    }, []);

    return (

        <div className="user-blog-page">

            {/* HEADER */}

            <div className="user-blog-header">

                <span>
                    OUR BLOGS
                </span>

                <h1>
                    Latest Aquaculture Insights
                </h1>

                <p>
                    Discover shrimp farming tips,
                    water quality management,
                    aquaculture solutions,
                    probiotics, and BioSol innovations.
                </p>

            </div>

            {/* LOADING */}

            {
                loading ? (

                    <div className="user-blog-loading">
                        Loading Blogs...
                    </div>

                ) : (

                    <div className="user-blog-grid">

                        {
                            blogs.map((blog) => (

                                <div
                                    className="user-blog-card"
                                    key={blog.blogId}
                                >

                                    {/* IMAGE */}

                                    <div className="user-blog-image">

                                        <img
                                            src={`${url}/${blog.blogImage}`}
                                            alt={blog.title}
                                        />

                                    </div>

                                    {/* CONTENT */}

                                    <div className="user-blog-content">

                                        {/* CATEGORY */}

                                        <div className="user-blog-category">

                                            <FaTag />

                                            {
                                                blog.category || "General"
                                            }

                                        </div>

                                        {/* TITLE */}

                                        <h2>
                                            {blog.title}
                                        </h2>

                                        {/* SHORT DESCRIPTION */}

                                        <p>
                                            {
                                                blog.shortDescription
                                            }
                                        </p>

                                        {/* FOOTER */}

                                        <div className="user-blog-footer">

                                            <span>

                                                <FaCalendarAlt />

                                                {
                                                    blog.createdDate
                                                        ? new Date(
                                                            blog.createdDate
                                                        ).toLocaleDateString()
                                                        : "N/A"
                                                }

                                            </span>

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/blog-details/${blog.blogId}`
                                                    )
                                                }
                                            >
                                                Read More

                                                <FaArrowRight />

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))
                        }

                    </div>
                )
            }

        </div>
    );
}