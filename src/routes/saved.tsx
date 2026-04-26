import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/saved")({
  component: Saved,
});

function Saved() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchSaved();
  }, []);

  async function fetchSaved() {
    const { data } = await supabase
      .from("saved_jobs")
      .select("id, jobs(*)")
      .eq("user_id", "demo-user");

    setJobs(data || []);
  }

  async function remove(id) {
    await supabase.from("saved_jobs").delete().eq("id", id);
    fetchSaved();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Saved Jobs</h1>

      {jobs.map((item) => (
        <div key={item.id} style={{ background: "#fff", padding: 10, marginBottom: 10 }}>
          <h3>{item.jobs.title}</h3>
          <p>{item.jobs.salary}</p>

          <button onClick={() => remove(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
