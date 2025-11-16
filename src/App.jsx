import { useEffect, useState } from "react";
import styles from "./App.module.css";

export const App = () => {
	const [todos, setTodos] = useState([]);

	useEffect(() => {
		fetch("https://jsonplaceholder.typicode.com/todos")
			.then((todosData) => todosData.json())
			.then((loadedTodos) => setTodos(loadedTodos));
	}, []);

	return (
		<div className={styles.app}>
			<div>
				{todos.map(({ id, title, completed }) => (
					<div className={styles.todo} key={id}>
						<input
							className={styles.checkbox}
							type="checkbox"
							checked={completed}
							readOnly
						/>
						{title}
					</div>
				))}
			</div>
		</div>
	);
};
