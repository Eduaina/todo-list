function AboutPage() {
  return (
    <div>
      <section className="about-page">
        <h1>About Todo List</h1>
        <p>
          Todo List is a simple and intuitive task management application designed to help you stay organized and keep track of your daily activities.
          Sign in to create, edit, complete, search, sort, delete, and paginate through your tasks. 
          Visit your profile to view a summary of your tasks, including active and completed tasks.
        </p>

        <h2>Features</h2>
        <ul>
          <li>Log in and log off with a session cookie and CSRF token</li>
          <li>Add new todos and edit their titles in place by clicking on them, complete, uncomplete and delete todos.</li>
          <li>Mark todos as completed and Unmark as well, filter the list by status.</li>
          <li>Search todos by title, sort by title or date created, and filter by all, active or completed</li>
          <li>Page through todos 10 at a time with adjustable page sizes</li>
          <li>Profile page with total, active and completed counts</li>
          <li>Log in and out, with a redirect back to the page you asked for</li>
        </ul>

        <h2>Technologies</h2>
        <ul>
          <li>
            React for the user interface, with hooks and reducers for state.
          </li>
          <li>
            React Router for page navigation and URL-based filters and pages.
          </li>
          <li>A REST API for loading, creating, and updating todos.</li>
          <li>Cookie-based sessions with a CSRF token on requests.</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;