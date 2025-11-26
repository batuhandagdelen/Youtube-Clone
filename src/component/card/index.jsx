import millify from "millify";
import React from "react";
import { SiPanasonic } from "react-icons/si";
import { Link } from "react-router-dom";

const Card = ({ video, isRow }) => {
  // videonunu içindeki thumbnailin son elemanını al

  const thumbnail = video.thumbnail.at(-1);

  //console.log(video);

  if (isRow) {
    return (
      <Link
        to={`/watch?v=${video.videoId}`}
        className="flex gap-2 md:gap-4 p-2 hover:bg-zinc-900 cursor-pointer transition rounded-lg"
      >
        {/* Thumbnail */}
        <div className="relative flex-1 max-w-[500px] rounded-lg overflow-hidden h-fit min-w-[190px] aspect-video bg-zinc-900">
          <img
            src={thumbnail?.url}
            className="size-full object-contain rounded-lg"
          />
        </div>

        {/* Video Bilgileri */}
        <div className="flex-1 flex flex-col gap-2 @2xl:gap-3">
          <h3 className="line-clamp-2 leading-tight text-base">
            {video.title}
          </h3>

          <p className="text-xs text-zinc-400 flex gap-2">
            <span>{video?.viewCountText}</span>*
            <span>{video?.publishedTimeText}</span>
          </p>

          <div className="flex items-center gap-2">
            <img
              src={video?.channelThumbnail?.[0]?.url}
              className="size-6 rounded-full @max-md:hidden"
            />
            <p className="text-sm text-zinc-400">{video?.channelTitle}</p>
          </div>

          <p className="text-xs line-clamp-2 text-zinc-400">
            {video?.description}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/watch?v=${video.videoId}`} className="group block">
      {/* resim alanı */}

      <div className="mb-3 w-full overflow-hidden rounded-xl aspect-video relative">
        <img
          src={thumbnail.url}
          alt="youtube-video"
          className="size-full object-cover group-hover:scale-105 transtion  "
        />

        {video.lengthText && (
          <span className="absolute bottom-1 right-1 bg-black/80 px-2 py-0.5 rounded text-xs">
            {video.lengthText}
          </span>
        )}

        {video.isLive && (
          <span className="absolute bottom-1 right-1 bg-red-600 text-white px-2 py-0.5 rounded">
            CANLI
          </span>
        )}
      </div>

      <div className="flex gap-3">
        <img
          src={video.channelThumbnail?.[0]?.url}
          alt="youtube-channel"
          className="size-14 rounded-full"
        />
        <div>
          <h3 className="line-clamp-2 leading-tight text-lg">{video.title}</h3>
          <p>{video.channelTitle}</p>
          <div className="flex items-center gap-1  text-xs text-[#aaaaaa]">
            <span className="line-clamp-1">
              {millify(Math.round(Math.random() * 1000000), {
                units: ["", "B", "Mn", "Mr"],
              })}{" "}
              görüntülenme
            </span>

            <span>*</span>
            <span className="line-clamp-1">7 gün önce</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
