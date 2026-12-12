function StartForm({ name, setName, dept, setDept, onStart }) {
  return (
    <form className="form-style" onSubmit={onStart}>
      <h1>Welcome to Quiz!</h1>
      <h3>Enter your Details</h3>
      <label>Name : </label>
      <input
        placeholder="Enter your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <br /><br />
      <label>Department : </label>
      <input
        placeholder="Enter your Department"
        value={dept}
        onChange={(e) => setDept(e.target.value)}
        required
      />
      <br /><br />
      <button type="submit">Start Quiz</button>
    </form>
  );
}

export default StartForm;