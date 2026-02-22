function Home() {
  function handleGetStarted() {
    window.location.href = "/genres"; // navigate to genres page
  }

  return (
    <>
      <h1>Welcome to ArtMap</h1>
      <button className="btn btn-primary" onClick={handleGetStarted}>
        Get Started
      </button>
    </>
  );
}

export default Home;
