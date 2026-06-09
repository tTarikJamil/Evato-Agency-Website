import React, { useEffect, useState } from 'react'
import HeadingSection from '../../components/HeadingSection'

const Testimonials = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [animating, setAnimating] = useState(false)
    const [direction, setDirection] = useState('right')

    const slides = [
        {
            left: {
                logo: "/images/logos/logo1.png",
                quote: "Their service completely exceeded our expectations. The team was professional, responsive, and delivered everything on time.",
                initial: "J",
                name: "John Doe",
                role: "CEO, TechCorp"
            },
            right: {
                logo: "/images/logos/logo2.png",
                quote: "Their insights helped us improve our marketing strategy significantly with measurable results.",
                initial: "S",
                name: "Jane Smith",
                role: "Marketing Lead, BizSoft"
            }
        },
        {
            left: {
                logo: "/images/logos/logo1.png",
                quote: "Project delivery was smooth and on time. Communication was clear throughout the process.",
                initial: "A",
                name: "Abdul Haque",
                role: "CEO, TechCorp"
            },
            right: {
                logo: "/images/logos/logo2.png",
                quote: "Highly professional team with excellent execution and communication.",
                initial: "W",
                name: "Watson Smith",
                role: "Marketing Lead, BizSoft"
            }
        },
        {
            left: {
                logo: "/images/logos/logo1.png",
                quote: "Their creativity helped us achieve results beyond expectations.",
                initial: "K",
                name: "Kabir Tapai",
                role: "CEO, TechCorp"
            },
            right: {
                logo: "/images/logos/logo2.png",
                quote: "Excellent quality work with strong attention to detail.",
                initial: "S",
                name: "Jane Smith",
                role: "Marketing Lead, BizSoft"
            }
        },
        {
            left: {
                logo: "/images/logos/logo1.png",
                quote: "Reliable service and consistent support throughout the project.",
                initial: "J",
                name: "John Doe",
                role: "CEO, TechCorp"
            },
            right: {
                logo: "/images/logos/logo2.png",
                quote: "Very supportive team who quickly solved every issue we faced.",
                initial: "S",
                name: "Jane Smith",
                role: "Marketing Lead, BizSoft"
            }
        }
    ]

    const changeSlide = (newIndex, dir) => {
        if (animating) return
        setDirection(dir)
        setAnimating(true)
        setTimeout(() => {
            setCurrentSlide(newIndex)
            setAnimating(false)
        }, 400)
    }

    const goNext = () => changeSlide((currentSlide + 1) % slides.length, 'right')
    const goPrev = () => changeSlide((currentSlide - 1 + slides.length) % slides.length, 'left')

    useEffect(() => {
        const interval = setInterval(() => {
            goNext()
        }, 3000)
        return () => clearInterval(interval)
    }, [currentSlide, animating])

    const { left, right } = slides[currentSlide]

    const slideStyle = {
        transition: 'transform 0.4s ease, opacity 0.4s ease',
        transform: animating
            ? direction === 'right' ? 'translateX(-60px)' : 'translateX(60px)'
            : 'translateX(0)',
        opacity: animating ? 0 : 1,
    }

    const TestimonialCard = ({ data }) => (
        <div className='w-full md:w-1/2 bg-white rounded-md shadow md:p-8 p-4 text-center'>
            <img src={data.logo} className="size-28 mx-auto my-2 object-contain" />
            <p className='text-gray-600 italic mb-4 md:w-3/5 mx-auto'>
                "{data.quote}"
            </p>
            <div className='flex flex-col items-center space-y-2'>
                <div className='size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold'>
                    {data.initial}
                </div>
                <h3 className='text-lg font-bold text-gray-800'>{data.name}</h3>
                <p className='text-sm text-gray-500'>{data.role}</p>
            </div>
        </div>
    )

    return (
        <div className='bg-bgcolor'>
            <div className='max-w-screen-2xl container mx-auto py-20 px-5'>

                <HeadingSection
                    heading="What Our Clients Say"
                    subheading="Testimonials"
                    description=""
                />

                {/* Carousel */}
                <div className="overflow-hidden rounded-md">
                    <div
                        className="flex w-full md:space-x-8 flex-col md:flex-row"
                        style={slideStyle}
                    >
                        {/* Left Card */}
                        <div className='w-full md:w-1/2 bg-white rounded-md shadow md:p-8 p-4 text-center relative'>
                            <img src={left.logo} className="size-28 mx-auto my-2 object-contain" />
                            <p className='text-gray-600 italic mb-4 md:w-3/5 mx-auto'>
                                "{left.quote}"
                            </p>
                            <div className='flex flex-col items-center space-y-2'>
                                <div className='size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold'>
                                    {left.initial}
                                </div>
                                <h3 className='text-lg font-bold text-gray-800'>{left.name}</h3>
                                <p className='text-sm text-gray-500'>{left.role}</p>
                            </div>

                            {/* Left Arrow inside Left Card */}
                            <button
                                onClick={goPrev}
                                className="btn btn-circle btn-sm absolute left-3 top-1/2 -translate-y-1/2"
                            >
                                ❮
                            </button>
                        </div>

                        {/* Right Card */}
                        <div className='w-full md:w-1/2 bg-white rounded-md shadow md:p-8 p-4 text-center relative'>
                            <img src={right.logo} className="size-28 mx-auto my-2 object-contain" />
                            <p className='text-gray-600 italic mb-4 md:w-3/5 mx-auto'>
                                "{right.quote}"
                            </p>
                            <div className='flex flex-col items-center space-y-2'>
                                <div className='size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold'>
                                    {right.initial}
                                </div>
                                <h3 className='text-lg font-bold text-gray-800'>{right.name}</h3>
                                <p className='text-sm text-gray-500'>{right.role}</p>
                            </div>

                            {/* Right Arrow inside Right Card */}
                            <button
                                onClick={goNext}
                                className="btn btn-circle btn-sm absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                ❯
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center mt-6 space-x-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => changeSlide(i, i > currentSlide ? 'right' : 'left')}
                            className={`h-3 rounded-full transition-all duration-300 ${i === currentSlide ? 'bg-blue-600 w-6' : 'bg-gray-300 w-3'}`}
                        />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Testimonials