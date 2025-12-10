"use client";
import { Table } from "antd";

export default function StudentsTable({ data }) {
  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "City", dataIndex: ["address", "city"] },
  ];

  return <Table rowKey="id" dataSource={data} columns={columns} />;
}
