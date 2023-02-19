import React from "react";
import styles from "../styles/userList.module.css";

const UserList = ({ userList }) => {
	return (
		<div className={styles.userList}>
			{userList.map((user) => {
				return (
					<div className={styles.userIcon}>
						{user.name.split(" ")[0][0]}
						{user.name.split(" ")[1] ? user.name.split(" ")[1][0] : "."}
					</div>
				);
			})}
		</div>
	);
};

export default UserList;
