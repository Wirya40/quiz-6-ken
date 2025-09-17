'use client'

import { useState } from "react";
import { Layout, Menu, Breadcrumb } from "antd";
import {
  HomeOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer, Sider } = Layout;

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");


  const breadcrumbItems = {
    home: ["Home"],
    profile: ["Home", "Profile"],
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {}
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        style={{
          background: "linear-gradient(180deg, #001529, #003366)",
        }}
      >
        <div
          style={{
            height: 48,
            margin: 16,
            color: "white",
            fontWeight: "bold",
            fontSize: 18,
            textAlign: "center",
          }}
        >
           MyApp
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[currentPage]}
          onClick={(e) => setCurrentPage(e.key)}
          items={[
            {
              key: "home",
              icon: <HomeOutlined />,
              label: "Home",
            },
            {
              key: "profile",
              icon: <UserOutlined />,
              label: "Profile",
            },
          ]}
          style={{
            background: "transparent",
            fontWeight: 500,
          }}
        />
      </Sider>

      {}
      <Layout>
        {}
        <Header
          style={{
            background: "linear-gradient(90deg, #0066cc, #00aaff)",
            paddingLeft: 20,
            fontWeight: "bold",
            fontSize: "18px",
            color: "white",
          }}
        >
          {currentPage === "home" ? " Home Page" : " Profile Page"}
        </Header>

        {}
        <Content style={{ margin: "24px 16px 0" }}>
          {}
         <Breadcrumb
          style={{ margin: "16px 0" }}
          items={breadcrumbItems[currentPage]?.map((item) => ({
            title: item,
          }))}
        />



          {}
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: "linear-gradient(135deg, #f0f9ff, #e0f7fa)",
              borderRadius: 12,
              boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
            }}
          >
            {currentPage === "home" && (
              <>
                <h2 style={{ color: "#0066cc" }}>Welcome to the Home Page </h2>
                <p style={{ color: "#333" }}>
                 hai
                </p>
              </>
            )}
            {currentPage === "profile" && (
              <>
                <h2 style={{ color: "#00aaff" }}>Your Profile </h2>
                <p style={{ color: "#333" }}>
                 hai juga
                </p>
              </>
            )}
          </div>
        </Content>

        {}
        <Footer
          style={{
            textAlign: "center",
            background: "#f0f2f5",
            padding: "12px",
            fontWeight: 500,
            color: "#555",
          }}
        >
        </Footer>
      </Layout>
    </Layout>
  );
}
