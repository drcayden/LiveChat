import React, {useState, useEffect} from "react";
import { useSelector } from "react-redux";
import { selectChat } from "../../reducers/chatReducer";

const VideoSource = () => {
	const selectedChat = useSelector(selectChat);

	const [videoId, setVideoId] = useState("");

	useEffect(() => {
		if(selectedChat.livestream_url) {
			setVideoId(selectedChat.livestream_url.split("youtube.com/watch?v=")[1].substring(0, 11));
		}
	}, [selectedChat])

	return (
		<>
			{videoId
				?   <iframe width="100%"
						height="100%"
						src={`https://www.youtube-nocookie.com/embed/${videoId}?si=WTkOe7DhXfYwYZV3&autoplay=1&rel=0&disablekb=1`}
						title="LiveChat Stream Player powered by YouTube"
						frameborder="0"
						allow="accelerometer; autoplay; encrypted-media; gyroscope; sandbox;"
						allowfullscreen>
					</iframe>
				: <h1>There is no video to show.</h1>
			}
		</>
	);
};

export default VideoSource;
