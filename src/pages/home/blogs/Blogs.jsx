import React from 'react'
import HeadingSection from '../../../components/HeadingSection'

const blogs = [
  { id: 1, image: "/images/blogs/blog1.png", category: "Technology", title: "How AI is Shaping the Future of Web Development", description: "Discover how artificial intelligence is transforming the way we build and design websites.", authorImage: "/images/authors/author1.png", authorName: "John Doe", authorRole: "Tech Blogger", readTime: "5 min read" },
  { id: 2, image: "/images/blogs/blog2.png", category: "Design", title: "10 Tips for Creating Stunning UI/UX Designs", description: "Learn the secrets to designing user interfaces that captivate and convert users.", authorImage: "/images/authors/author2.png", authorName: "Jane Smith", authorRole: "UX Designer", readTime: "7 min read" },
  { id: 3, image: "/images/blogs/blog3.png", category: "Development", title: "Understanding JavaScript Closures in Depth", description: "A comprehensive guide to one of the most powerful concepts in JavaScript.", authorImage: "/images/authors/author3.png", authorName: "Mark Johnson", authorRole: "Frontend Developer", readTime: "6 min read" },
  { id: 4, image: "/images/blogs/blog4.png", category: "Business", title: "Why Digital Transformation is Essential for Success", description: "Explore how businesses can thrive by adopting digital transformation strategies.", authorImage: "/images/authors/author4.png", authorName: "Emily Carter", authorRole: "Business Analyst", readTime: "4 min read" },
]

const categoryColors = {
  Technology: "bg-violet-50 text-violet-700",
  Design: "bg-pink-50 text-pink-700",
  Development: "bg-blue-50 text-blue-700",
  Business: "bg-amber-50 text-amber-700",
}

const Blogs = () => {
  return (
    <div className='section-container'>
      <HeadingSection heading="Latest Articles and Insights" subheading="Our Blogs" description="Stay updated with the latest trends and insights from our expert team." />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {blogs.map((blog) => (
          <article key={blog.id} className='group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer'>
            <div className='overflow-hidden h-48 relative'>
              <img
                src={blog.image}
                alt={blog.title}
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
              />
              <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${categoryColors[blog.category] || "bg-gray-50 text-gray-600"}`}>
                {blog.category}
              </span>
            </div>

            <div className='p-5'>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-xs text-gray-400 font-medium'>{blog.readTime}</span>
              </div>
              <h3 className='text-base font-bold text-gray-900 mb-2 leading-snug line-clamp-2'>{blog.title}</h3>
              <p className='text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed'>{blog.description}</p>

              <div className='flex items-center gap-2.5 pt-4 border-t border-gray-50'>
                <img src={blog.authorImage} alt={blog.authorName} className='w-8 h-8 rounded-full object-cover ring-2 ring-indigo-100' />
                <div>
                  <p className='text-xs font-bold text-gray-800'>{blog.authorName}</p>
                  <p className='text-xs text-gray-400'>{blog.authorRole}</p>
                </div>
                <div className='ml-auto w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity'>
                  <svg className='w-3.5 h-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M17 8l4 4m0 0l-4 4m4-4H3' />
                  </svg>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className='text-center mt-10'>
        <button className='btn-outline-custom inline-flex items-center gap-2'>
          View All Articles
          <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 8l4 4m0 0l-4 4m4-4H3' />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Blogs
