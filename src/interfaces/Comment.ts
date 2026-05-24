export interface IComment {
	id: number;
	content: string;
	userId: number;
	postId: number;
	user: {
		id: number;
		username: string;
		avatar: string;
	};
	createdAt: string;
}
