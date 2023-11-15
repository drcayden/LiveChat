import React from "react";
import styles from "./styles/chatroom.module.css";

const Message = ({ content, sender, time, self }) => {
	return (
		<>
			{self ? (
				<div className={styles.outgoingMessage}>
					{time ? <p className={styles.time}>{time}</p> : null}
					<div className={styles.outgoingMessageBox}>
						{sender}: {content}
					</div>
				</div>
			) : (
				<div className={styles.incomingMessage}>
					{time ? <p className={styles.time}>{time}</p> : null}
					<div className={styles.incomingMessageBox}>
						{sender}: {content}
					</div>
				</div>
			)}
		</>
	);
};

export default Message;
