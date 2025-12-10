"use client";
import { Table } from "antd";

export default function PostTable({ data }) {
  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Body", dataIndex: "body" },
  ];

  return <Table rowKey="id" dataSource={data} columns={columns} />;
}
