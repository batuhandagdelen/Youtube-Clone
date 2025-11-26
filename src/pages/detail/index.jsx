import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../utils/api";
import Spinner from "../../component/loader/spinner";
import Error from "../../component/error";
import ReactPlayer from "react-player";
import ChannelInfo from "./channel-info";
import Description from "./description";
import Card from "../../component/card";
import Comments from "./comments";

const Detail = () => {
  // verileri state de tut

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [video, setVideo] = useState(null);

  // card componenti içinde tanımlanan link elemanıyla yönlendirilen urldeki parametreleri al
  const [searcParams, setSearchParams] = useSearchParams();
  const id = searcParams.get("v");

  // api a istek at

  useEffect(() => {
    // loading i çalıştır

    setLoading(true);

    const params = {
      id: id,
      extend: "1",
    };

    api
      .get("/video/info", { params })
      .then((res) => setVideo(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;

  if (error) return <Error message={error} />;

  return (
    <div className="page @max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6">
      {/* Video alanı */}
      <div className="flex-1 lg:max-w-[854px]">
        {/* oynatıcı */}
        <div className="w-full aspect-video rounded-xl overflow-hidden mb-4">
          <ReactPlayer
            src={`https://www.youtube.com/watch?v=${video.id}`}
            width="100%"
            height="100%"
            controls
          />
        </div>
        {/* Bilgiler */}
        <div className="space-y-4">
          <h1 className="text-xl font-bold line-clamp-2 leading-tight">
            {video.title}
          </h1>
          <ChannelInfo video={video} />
          <Description video={video} />
          <Comments videoId={video.id} />
        </div>
      </div>
      {/* Önerilen videolar */}
      <div className="lg:w-[400px]">
        <h2 className="text-lg font-semibold mb-4 hidden lg:block">
          Önerilen Videolar
        </h2>
        <div className="flex flex-col gap-5">
          {video.relatedVideos.data.map((video, key) => (
            <Card video={video} key={key} isRow />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;
