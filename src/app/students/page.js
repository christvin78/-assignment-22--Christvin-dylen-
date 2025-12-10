"use client";

import { useEffect, useState } from "react";
import { Tabs, Spin, Button, Space } from "antd";
import StudentsTable from "../components/StudentsTable";
import PostTable from "../components/PostTable";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [posts, setPosts] = useState([]);

  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [activeKey, setActiveKey] = useState("1");

  useEffect(() => {
    fetch("/api/students")
      .then(res => res.json())
      .then(data => setStudents(data))
      .finally(() => setLoadingStudents(false));

    fetch("/api/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .finally(() => setLoadingPosts(false));
  }, []);

  const switchToStudents = () => setActiveKey("1");
  const switchToPosts = () => setActiveKey("2");

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20 }}>Students & Posts</h1>

      {/* BUTTON SWITCH */}
      <Space style={{ marginBottom: 20 }}>
        <Button
          type={activeKey === "1" ? "primary" : "default"}
          onClick={switchToStudents}
        >
          Students
        </Button>

        <Button
          type={activeKey === "2" ? "primary" : "default"}
          onClick={switchToPosts}
        >
          Posts
        </Button>
      </Space>

      {/* TABS */}
      <Tabs
        activeKey={activeKey}
        onChange={setActiveKey}
        tabBarStyle={{ fontSize: 16, marginBottom: 30 }}
        items={[
          {
            key: "1",
            label: "Students (Static)",
            children: loadingStudents ? (
              <Spin />
            ) : (
              <StudentsTable data={students} />
            )
          },
          {
            key: "2",
            label: "Posts (Server-side)",
            children: loadingPosts ? (
              <Spin />
            ) : (
              <PostTable data={posts} />
            )
          }
        ]}
      />
    </div>
  );
}
