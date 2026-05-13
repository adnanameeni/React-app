function App() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 AWS Deployment Project</h1>

        <p style={styles.text}><b>Name:</b> Adnan Ameeni</p>
        <p style={styles.text}><b>Registration No:</b> 22MDSWE220</p>

        <p style={styles.footer}>Built using React + Vite ⚡</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "350px"
  },
  title: {
    marginBottom: "20px",
    color: "#333"
  },
  text: {
    fontSize: "16px",
    margin: "10px 0",
    color: "#444"
  },
  footer: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#777"
  }
};

export default App;