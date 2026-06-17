import { Star, Quote, ExternalLink } from 'lucide-react';
import { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Button } from './ui/button';

interface ReviewsSectionProps {
  config: any;
}

export function ReviewsSection({ config }: ReviewsSectionProps) {
  const sliderRef = useRef<any>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-gradient-to-br from-[var(--pharmacy-dark-blue)] to-[var(--pharmacy-blue-900)] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--pharmacy-light-blue)] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100">
            Trusted by the Soshanguve community for quality pharmaceutical care
          </p>

          {/* Overall Rating */}
          <div className="mt-8 inline-flex flex-col items-center bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 border border-white/20">
            <div className="flex items-center space-x-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold text-white">{config.rating.overall}</span>
              <span className="text-lg text-blue-200">out of 5</span>
            </div>
            <p className="text-sm text-blue-200 mt-1">Based on {config.rating.count} reviews</p>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="reviews-slider pb-12">
          <Slider ref={sliderRef} {...settings}>
            {config.reviews.map((review: any) => (
              <div key={review.id} className="px-3">
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl h-full relative group hover:scale-105 transition-transform duration-300">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-[var(--pharmacy-light-blue)] rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-6 h-6 text-white" />
                  </div>

                  {/* Stars */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < review.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 min-h-[120px]">
                    "{review.text}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--pharmacy-light-blue)] to-[var(--pharmacy-dark-blue)] flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {review.author.split(' ').map((n: string) => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[var(--pharmacy-dark-blue)]">{review.author}</p>
                      <p className="text-xs text-gray-500">{formatDate(review.date)}</p>
                    </div>
                    {review.verified && (
                      <div className="px-2 py-1 bg-[var(--pharmacy-blue-50)] rounded-full">
                        <span className="text-xs font-medium text-[var(--pharmacy-dark-blue)]">✓ Verified</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* See All Reviews Button */}
        <div className="text-center mt-8">
          <Button
            onClick={() => window.open(config.business.googleMapsLink, '_blank')}
            size="lg"
            className="bg-white text-[var(--pharmacy-dark-blue)] hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all text-base md:text-lg px-8 py-6"
          >
            See All Google Reviews
            <ExternalLink className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      <style>{`
        .reviews-slider .slick-dots {
          bottom: -40px;
        }
        .reviews-slider .slick-dots li button:before {
          color: white;
          font-size: 12px;
        }
        .reviews-slider .slick-dots li.slick-active button:before {
          color: var(--pharmacy-light-blue);
        }
        .slick-prev,
        .slick-next {
          z-index: 10;
        }
        .slick-prev:before,
        .slick-next:before {
          color: white;
          font-size: 32px;
        }
      `}</style>
    </section>
  );
}
