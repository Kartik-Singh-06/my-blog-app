# 🚀 Blog Listing App 

**Frontend Implementation** using **Next.js App Router**, **JavaScript**, **100% Server Components**.

[![Vercel Deploy](https://vercel.com/button)](https://vercel.com/new/clone?repository=https://github.com/Kartik-Singh-06/blog-app)

## 🎯 Features Implemented

✅ **Blog Listing** - 3 blogs per row (responsive grid)  
✅ **Pagination** - Server-side (9 posts/page)  
✅ **Single Blog View** - Dynamic routes `/blog/[id]`  
✅ **Sticky Header** - Fixed navigation  
✅ **Server Components Only** - No client-side JS  
✅ **Clean & Reusable** - Component-based architecture  


## 📱 App Flow
```
Landing (/) ──→ Blog Listing (/blog?page=1) ──→ Single Post (/blog/123)
↓ Pagination
Blog Listing (/blog?page=2...)
```

## 📂 Project Structure
```
app/
├── blog/
│ ├── page.js # Listing + Pagination
│ └── [id]/
│ └── page.js # Single post view
├── components/
│ ├── Header.jsx 
│ ├── BlogCard.jsx 
│ └── Pagination.jsx 
├── layout.js # Root layout
└── page.js # Landing page
```

## 🔗 Live Demo & Repo
**Deployed App**: [https://my-blog-app-beta-ruby.vercel.app/](https://my-blog-app-beta-ruby.vercel.app/)  
**GitHub Repo**: [https://github.com/Kartik-Singh-06/my-blog-app.git](https://github.com/Kartik-Singh-06/my-blog-app.git)

## 🚀 Quick Start

```bash
# 1. Clone & Install
git clone https://github.com/YOUR_USERNAME/blog-app.git
cd blog-app
npm install

# 2. Run Dev Server
npm run dev

# 3. Open localhost:3000/
```
### API Integration
##### Data Source: Sling Academy Blog Posts API
```
GET /blog                    # Listing (?page=1)
GET /blog?page=2            # Paginated
GET /blog/{id}              # Single post
```

