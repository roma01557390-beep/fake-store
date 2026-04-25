import React from "react";


export default function Footer() {
  return (
    <footer
      className="text-light py-4 mt-5"
      style={{ backgroundColor: "#802c6e" }}
    >
      <div className="container text-center ">
        <p className="mb-2 mb-md-0 text-center" >
          &copy; {new Date().getFullYear()} Fake Store Inc.
        </p>
        
      </div>
    </footer>
  );
}