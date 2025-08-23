
useEffect(() => {
  axios.get("http://localhost:4000/problem/all")
    .then(res => {
      console.log("API Response:", res.data);
      setProblems(res.data);
    })
    .catch(err => console.log(err));
}, []);
