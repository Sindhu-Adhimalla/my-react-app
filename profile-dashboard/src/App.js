import React, { useState } from "react";

const TabButton = ({ isActive, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      flex: 1,
      padding: "10px 20px",
      border: "none",
      borderRadius: "10px",
      backgroundColor: isActive ? "#3a3f47" : "transparent",
      color: isActive ? "#ffffff" : "#9ca3af",
      fontWeight: isActive ? "600" : "400",
      cursor: "pointer",
      transition: "0.3s ease",
    }}
  >
    {children}
  </button>
);

const IconButton = ({ children, onClick }) => (
  <button
    onClick={onClick}
    style={{
      backgroundColor: "transparent",
      border: "1px solid #4b5563",
      borderRadius: "50%",
      color: "#9ca3af",
      width: "32px",
      height: "32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      marginLeft: "8px",
      fontSize: "16px",
    }}
  >
    {children}
  </button>
);

const ImageCard = ({ src, alt }) => (
  <div
    style={{
      flex: "1",
      borderRadius: "10px",
      overflow: "hidden",
      backgroundColor: "#3a3f47",
      height: "110px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>
);

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("About Me");
  const [galleryImages, setGalleryImages] = useState([
    { id: 1, src: "https://via.placeholder.com/150/111111/FFFFFF?text=1", alt: "Img1" },
    { id: 2, src: "https://via.placeholder.com/150/111111/FFFFFF?text=2", alt: "Img2" },
    { id: 3, src: "https://via.placeholder.com/150/111111/FFFFFF?text=3", alt: "Img3" },
  ]);

  const handleAddImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImage = URL.createObjectURL(file);
      setGalleryImages([...galleryImages, { id: Date.now(), src: newImage, alt: file.name }]);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "About Me":
        return (
          <p style={{ color: "#d1d5db", lineHeight: "1.6", fontSize: "14px" }}>
            Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this
            awesome company for 3 years now.
            <br />
            <br />
            I was born and raised in Albany, NY & have been living in Santa Carla for the past
            10 years with my wife Tiffany and my 4-year-old twin daughters – Emma and Ella. Both
            of them are just starting school, so my calendar is usually blocked between 9–10 AM.
            This is a...
          </p>
        );
      case "Experiences":
        return <p style={{ color: "#d1d5db" }}>Experiences content goes here...</p>;
      case "Recommended":
        return <p style={{ color: "#d1d5db" }}>Recommended content goes here...</p>;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        padding: "30px 15px",
        fontFamily: "Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* About Me Section */}
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "#1f2937",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
          padding: "20px",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginBottom: "15px",
            backgroundColor: "#111827",
            borderRadius: "10px",
            padding: "5px",
          }}
        >
          <TabButton isActive={activeTab === "About Me"} onClick={() => setActiveTab("About Me")}>
            About Me
          </TabButton>
          <TabButton isActive={activeTab === "Experiences"} onClick={() => setActiveTab("Experiences")}>
            Experiences
          </TabButton>
          <TabButton isActive={activeTab === "Recommended"} onClick={() => setActiveTab("Recommended")}>
            Recommended
          </TabButton>
        </div>

        <div
          style={{
            backgroundColor: "#111827",
            borderRadius: "10px",
            padding: "15px",
            maxHeight: "150px",
            overflowY: "auto",
          }}
        >
          {renderTabContent()}
        </div>
      </div>

      {/* Gallery Section */}
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "#1f2937",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <h3 style={{ color: "white", margin: 0, fontWeight: "500" }}>Gallery</h3>

          <div style={{ display: "flex", alignItems: "center" }}>
            <label
              htmlFor="fileUpload"
              style={{
                backgroundColor: "#3a3f47",
                color: "white",
                borderRadius: "10px",
                padding: "8px 14px",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              + ADD IMAGE
            </label>
            <input
              id="fileUpload"
              type="file"
              accept="image/*"
              onChange={handleAddImage}
              style={{ display: "none" }}
            />
            <IconButton>←</IconButton>
            <IconButton>→</IconButton>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          {galleryImages.map((img) => (
            <ImageCard key={img.id} src={img.src} alt={img.alt} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;