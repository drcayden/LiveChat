import React from "react";
import styles from "../styles/userList.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { nanoid } from "nanoid";

const UserList = ({ users, publicity }) => {
	return (
		<div className={styles.userList}>
			{!publicity && (
				<div className={styles.userIcon}>
					<FontAwesomeIcon icon="fa-solid fa-user-lock" />
				</div>
			)}
			
			{users.map((user) => {				
				return (
					<>Hello</>
					// <div className={styles.userIcon} 
					// key={nanoid()}
					// >
					// 	{user.user_name.split(" ")[0][0]}
					// 	{user.user_name.split(" ")[1] ? user.user_name.split(" ")[1][0] : "."}
					// </div>
				);
			})}
		</div>
	);
};

export default UserList;
