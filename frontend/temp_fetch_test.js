(async () => {
  try {
    const res = await fetch("http://localhost:3000/api/todos");
    const data = await res.json();
    console.log("OK", data);
  } catch (err) {
    console.error("ERR", err);
    process.exit(1);
  }
})();
