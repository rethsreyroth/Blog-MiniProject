# Blog Admin Dashboard

A complete, modern blog admin dashboard built with HTML, CSS, Bootstrap, and JavaScript. Ready to integrate with your REST API.

## 📁 Project Structure

```
blog-admin/
├── login.html              # Login page
├── register.html           # Registration page
├── css/
│   ├── auth.css           # Authentication pages styles
│   └── style.css          # Main dashboard styles
├── js/
│   ├── auth.js            # Authentication logic
│   ├── main.js            # Common functions
│   ├── dashboard.js       # Dashboard page logic
│   ├── my-articles.js     # My articles page logic
│   ├── create-article.js  # Create article page logic
│   ├── article-detail.js  # Article detail page logic
│   ├── categories.js      # Categories page logic
│   └── profile.js         # Profile page logic
└── pages/
    ├── dashboard.html      # Dashboard page
    ├── my-articles.html    # My articles list
    ├── create-article.html # Create/edit article
    ├── article-detail.html # Article detail view
    ├── categories.html     # Categories management
    └── profile.html        # User profile
```

## ✨ Features

### 1. Authentication
- ✅ Login page with password toggle
- ✅ Registration page with validation
- ✅ Remember me functionality
- ✅ Token-based authentication
- ✅ Logout functionality

### 2. Dashboard
- ✅ Statistics cards (Total Articles, Views, Categories, Likes)
- ✅ Recent articles grid
- ✅ Responsive design

### 3. My Articles
- ✅ List all user's articles
- ✅ Search functionality
- ✅ Filter by category and status
- ✅ Pagination
- ✅ Click to view details

### 4. Article Detail
- ✅ Full article view
- ✅ Edit and delete buttons
- ✅ View stats (views, likes, comments)
- ✅ Display tags

### 5. Create Article
- ✅ Rich form with all fields
- ✅ Image upload with preview
- ✅ Category selection
- ✅ Tags input
- ✅ Status selection (Draft/Published/Archived)
- ✅ Save as draft functionality

### 6. Categories
- ✅ List all categories in table
- ✅ Create new category
- ✅ Edit existing category
- ✅ Delete category
- ✅ Search categories
- ✅ Color picker for categories

### 7. Profile
- ✅ Account information tab
- ✅ Security (change password) tab
- ✅ Preferences tab
- ✅ Avatar upload
- ✅ Multiple form sections

## 🔧 API Integration

### Configuration

Edit the `API_BASE_URL` in `js/auth.js` and `js/main.js`:

```javascript
const API_BASE_URL = 'https://your-api-url.com/api';
```

### Required API Endpoints

#### Authentication
- `POST /auth/login` - Login user
- `POST /auth/register` - Register new user

#### Articles
- `GET /articles` - Get all articles (with query params)
- `GET /articles/my` - Get user's articles
- `GET /articles/:id` - Get single article
- `POST /articles` - Create new article
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article

#### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

#### Profile
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `POST /profile/change-password` - Change password
- `PUT /profile/preferences` - Update preferences

#### Stats
- `GET /stats` - Get dashboard statistics

### Authentication Headers

All authenticated requests should include:

```javascript
headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE'
}
```

## 🎨 Customization

### Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --dark-bg: #1a1d2e;
    --sidebar-bg: #0f1117;
    --primary-color: #3b82f6;
    --success-color: #10b981;
    --danger-color: #ef4444;
    --warning-color: #f59e0b;
}
```

### Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## 📱 Mobile Support

- Collapsible sidebar
- Touch-friendly navigation
- Responsive tables
- Optimized forms for mobile

## 🚀 Getting Started

1. **Update API URL** in `js/auth.js` and `js/main.js`
2. **Customize branding** (logo, colors, etc.)
3. **Test with your API** endpoints
4. **Deploy** to your hosting

## 📝 Data Format Examples

### Article Object
```json
{
    "id": "1",
    "title": "Article Title",
    "description": "Brief description",
    "content": "Full article content",
    "image": "https://example.com/image.jpg",
    "category": {
        "id": "1",
        "name": "Technology"
    },
    "author": {
        "id": "1",
        "name": "John Doe",
        "avatar": "https://example.com/avatar.jpg"
    },
    "tags": ["tech", "coding"],
    "status": "published",
    "views": 100,
    "likes": 50,
    "comments": 10,
    "createdAt": "2024-01-01T00:00:00Z"
}
```

### Category Object
```json
{
    "id": "1",
    "name": "Technology",
    "slug": "technology",
    "description": "Tech articles",
    "color": "#3b82f6",
    "articleCount": 10,
    "createdAt": "2024-01-01T00:00:00Z"
}
```

### User Object
```json
{
    "id": "1",
    "fullname": "John Doe",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Developer and blogger",
    "website": "https://johndoe.com",
    "phone": "+1234567890",
    "location": "New York, USA"
}
```

## 🔒 Security Features

- Token-based authentication
- Password visibility toggle
- CSRF protection ready
- XSS prevention
- Input validation

## 📄 License

This project is open source and available for personal and commercial use.

## 💡 Tips

1. Always validate inputs on both client and server
2. Implement proper error handling
3. Use HTTPS in production
4. Implement rate limiting on API
5. Add loading states for better UX
6. Consider adding toast notifications
7. Implement proper image optimization

## 🐛 Troubleshooting

### Issue: Login not working
- Check API_BASE_URL is correct
- Verify CORS is enabled on API
- Check network tab for errors

### Issue: Images not uploading
- Verify FormData is being sent correctly
- Check file size limits
- Ensure server accepts multipart/form-data

### Issue: Token expired
- Implement token refresh logic
- Add auto-logout on 401 responses

## 📞 Support

For questions or issues, please refer to your API documentation or create an issue in your repository.

---

Built with ❤️ for Blog Admins
