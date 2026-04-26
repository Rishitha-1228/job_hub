import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  // 🔹 FETCH JOBS
  async function fetchJobs() {
    try {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setJobs(data || []);
    } catch (err: any) {
      alert(err.message);
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  // 🔹 ADD JOB
  async function handleAddJob() {
    try {
      const { error } = await supabase.from("jobs").insert([
        {
          title,
          salary,
          location,
          type,
        },
      ]);

      if (error) throw error;

      alert("Job added ✅");

      setTitle("");
      setSalary("");
      setLocation("");
      setType("");

      fetchJobs();
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div style={{ display: "flex" }}>
      {/* SIDEBAR */}
      <div
        style={{
          width: 200,
          height: "100vh",
          background: "#1e293b",
          color: "#fff",
          padding: 20,
        }}
      >
        <h2>Admin</h2>
        <p>Jobs</p>
        <p>Saved Jobs</p>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 40 }}>
        <h1>Job Dashboard</h1>

        {/* ADD FORM */}
        <div
          style={{
            background: "#f3f4f6",
            padding: 20,
            borderRadius: 10,
            maxWidth: 500,
          }}
        >
          <h2>Add Job</h2>

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <br />
          <input
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
          <br />
          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <br />
          <input
            placeholder="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          />
          <br />
          <button onClick={handleAddJob}>Add Job</button>
        </div>

        {/* JOB LIST */}
        <h2 style={{ marginTop: 30 }}>All Jobs</h2>

        {jobs.length === 0 ? (
          <p>No jobs found</p>
        ) : (
          jobs.map((job: any) => (
            <div
              key={job.id}
              style={{
                border: "1px solid #ccc",
                marginTop: 10,
                padding: 10,
                borderRadius: 8,
              }}
            >
              <h3>{job.title}</h3>
              <p>{job.salary}</p>
              <p>{job.location}</p>
              <p>{job.type}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}