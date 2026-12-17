<form
	method="POST"
	action="?/delete"
	onsubmit={(e) => {
		if (!confirm('Delete this project and its page? This cannot be undone.\n\nTip: to take it off the website but keep it, untick “Show on the website” instead.')) e.preventDefault();
	}}
>
	<button class="danger" type="submit">Delete this project</button>
</form>

<style>
	.danger {
		margin-top: 1.4rem;
		font: inherit;
		font-size: 0.88rem;
		color: #a33a2a;
		background: none;
		border: 1px solid #e5b8ae;
		border-radius: 999px;
		padding: 0.45rem 1.1rem;
		cursor: pointer;
	}

	.danger:hover {
		background: #fdf1ee;
	}
</style>
