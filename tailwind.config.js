/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/index.jsx", "./app/Header.jsx", "./app/Body.jsx", "./app/Footer.jsx", "./app/Blogs.jsx", "./app/BlogPage.jsx",
    "./app/Login.jsx", "./app/Personal.jsx", "./app/MyImage.jsx", "./app/Skills.jsx", "./app/Admin.jsx", "./app/ForgotPassword.jsx",
    "./app/UploadImage.jsx", "./app/CreateBlog.jsx", "./app/ProjectContainer.jsx"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}