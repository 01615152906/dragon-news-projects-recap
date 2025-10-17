// import React from 'react';

// const NewsCard = ({ news }) => {
//     return (
//         <div>
//             <h2>news</h2>
//         </div>
//     );
// };

// export default NewsCard;



// import { formatDate } from "date-fns";
import { FaRegBookmark, FaShareAlt, FaStar, FaRegStar, FaEye } from "react-icons/fa";
import { Link, Links } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
  } = news;

  // ⭐ Function to render 5 stars based on rating.number
  const renderStars = (num) => {
    return Array.from({ length: 5 }, (_, i) =>
      i < num ? (
        <FaStar key={i} className="text-orange-500" />
      ) : (
        <FaRegStar key={i} className="text-orange-300" />
      )
    );
  };

 const formatDate = new Date(news.author?.published_date).toLocaleDateString();

  return (
    <div className="card bg-base-100 shadow-md rounded-lg overflow-hidden">
      {/* Header (Author + Actions) */}
      <div className="flex justify-between bg-base-200 items-center px-4 py-3 ">
        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 h-10 rounded-full">
              <img src={author?.img} alt={author?.name} />
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-sm">{author?.name}</h2>
            {/* <p className="text-xs text-gray-500">
              {new Date(news.author.published_date).toLocaleDateString()}
            </p> */}
  <p className="text-xs text-gray-500" >{ formatDate }</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 text-gray-600">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
       <Link to="https://react-icons.github.io/react-icons/icons/fa/">  <FaShareAlt className="cursor-pointer hover:text-primary" /></Link>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 py-3">
        <h2 className="text-lg font-bold">{title}</h2>
      </div>

      {/* Thumbnail */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-56 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-3">
          {details.length > 200 ? details.slice(0, 200) + "..." : details}
        </p>

        <Link  to={`/news-details/${id}`} className=" btn btn-secondary font-semibold hover:underline">
          Read More
        </Link>
      </div>

      {/* Footer (Rating + Views) */}
      <div className="flex justify-between items-center px-5 py-3 ">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex">{renderStars(rating?.number)}</div>
          <span className="font-medium">{rating?.number}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;