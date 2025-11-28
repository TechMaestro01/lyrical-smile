# Lyrical Smile - Farming Equipment E-Commerce Store

![Lyrical Smile Logo](https://placehold.co/1200x300/2f8f3f/ffffff?text=Lyrical+Smile+Farming+Equipment)

A modern, responsive e-commerce platform specializing in farming equipment, machinery, hardware, and animal feed. Built with vanilla JavaScript, PHP backend, and PayPal integration for secure payments.

## 🌟 Features

### Core Functionality
- **Product Catalog**: Browse farming equipment, machinery, hardware, and animal feed
- **Advanced Search & Filtering**: Search by name/description and filter by category
- **Product Details**: Detailed product pages with specifications, pricing, and stock information
- **Shopping Cart**: Persistent cart with localStorage, quantity management, and stock validation
- **Secure Checkout**: Multi-step checkout process with customer details collection
- **PayPal Integration**: Secure payment processing using PayPal's JavaScript SDK
- **Responsive Design**: Mobile-first design that works on all devices
- **Sale Badges**: Visual indicators for discounted products
- **Related Products**: Smart recommendations on product detail pages

### Technical Features
- **Stock Management**: Real-time stock validation prevents overselling
- **Toast Notifications**: User-friendly feedback for all actions
- **Loading States**: Professional loading indicators during API calls
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **CORS Support**: Backend configured for cross-origin requests
- **JSON API**: RESTful backend endpoints for order processing

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Custom responsive design with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript with modern features
- **PayPal JavaScript SDK**: Official PayPal integration

### Backend
- **PHP 7.4+**: Server-side order processing
- **PayPal REST API**: Secure payment processing
- **JSON**: Data interchange format

### Development Tools
- **Live Server**: Local development server for testing
- **Git**: Version control
- **VS Code**: Recommended IDE

## 📋 Prerequisites

Before running this project, ensure you have:

- **Web Server**: Apache/Nginx with PHP support, or use VS Code Live Server extension
- **PHP 7.4 or higher**: For backend order processing
- **PayPal Business Account**: For payment processing
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lyrical-smile.git
   cd lyrical-smile
   ```

2. **Set up the project structure**
   ```
   lyrical-smile/
   ├── index.html
   ├── product.html
   ├── app.js
   ├── styles.css
   ├── products.json
   └── backend/
       └── create_order.php
   ```

3. **Configure PayPal Credentials**

   Edit `backend/create_order.php`:
   ```php
   $CLIENT_ID = 'YOUR_PAYPAL_CLIENT_ID_HERE';
   $CLIENT_SECRET = 'YOUR_PAYPAL_SECRET_KEY_HERE';
   $IS_PRODUCTION = false; // Set to true for live payments
   ```

   Also update the PayPal SDK script in both HTML files:
   ```html
   <script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=EUR"></script>
   ```

4. **Start the development server**

   **Option A: VS Code Live Server**
   - Install the "Live Server" extension
   - Right-click `index.html` and select "Open with Live Server"

   **Option B: PHP Built-in Server**
   ```bash
   php -S localhost:8000
   ```

5. **Access the application**
   - Open `http://localhost:5500` (Live Server) or `http://localhost:8000` (PHP)
   - The application should load with sample products

## ⚙️ Configuration

### PayPal Setup

1. **Create PayPal Developer Account**
   - Visit [PayPal Developer](https://developer.paypal.com/)
   - Create a business account

2. **Get API Credentials**
   - Go to Dashboard → Apps & Credentials
   - Create a new app for "Lyrical Smile"
   - Copy Client ID and Secret

3. **Environment Settings**
   - **Sandbox**: For testing (`$IS_PRODUCTION = false`)
   - **Production**: For live payments (`$IS_PRODUCTION = true`)

### Product Management

Products are stored in `products.json`. Each product has:
```json
{
  "id": "unique_identifier",
  "name": "Product Name",
  "category": "Machinery|Hardware|Animal Feed",
  "description": "Detailed description",
  "price": 18950.00,
  "originalPrice": 20000.00, // For sale pricing
  "image": "https://example.com/image.jpg",
  "stock": 2 // Available quantity
}
```

## 📖 Usage

### For Customers

1. **Browse Products**
   - View all products on the homepage
   - Use search bar to find specific items
   - Filter by category using the dropdown

2. **View Product Details**
   - Click "View Details" on any product card
   - See full description, pricing, and stock status
   - View related products

3. **Add to Cart**
   - Click "🛒 Add to Cart" from any product
   - Cart persists across browser sessions
   - Stock validation prevents overselling

4. **Checkout Process**
   - Click cart icon to review items
   - Enter shipping details
   - Complete payment via PayPal
   - Receive confirmation

### For Developers

#### Adding New Products
1. Add product data to `products.json`
2. Ensure unique IDs and valid image URLs
3. Update stock levels as needed

#### Customizing Styling
- Modify `styles.css` for branding changes
- Update color variables in `:root`
- Adjust responsive breakpoints as needed

#### Extending Functionality
- Add new categories in `products.json`
- Implement user accounts in future versions
- Add inventory management system

## 🔌 API Endpoints

### Create Order
**Endpoint:** `POST /backend/create_order.php`

**Request Body:**
```json
{
  "cart": [
    {
      "id": "p1",
      "qty": 2
    }
  ]
}
```

**Response:**
```json
{
  "id": "PAYPAL_ORDER_ID",
  "status": "CREATED",
  "links": [...]
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

## 📁 Project Structure

```
lyrical-smile/
├── index.html              # Main product listing page
├── product.html            # Individual product detail page
├── app.js                  # Frontend application logic
├── styles.css              # Application styling
├── products.json           # Product catalog data
├── backend/
│   └── create_order.php    # PayPal order creation API
├── images/                 # Static assets (if any)
└── documentation/          # Additional docs
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Product listing loads correctly
- [ ] Search and filter functionality works
- [ ] Product detail pages display properly
- [ ] Cart operations (add/remove/change quantity)
- [ ] Stock validation prevents invalid orders
- [ ] Checkout modal opens and validates input
- [ ] PayPal button renders and processes payments
- [ ] Responsive design on mobile devices
- [ ] Error handling displays appropriate messages

### PayPal Testing

Use PayPal Sandbox for testing:
- Use sandbox buyer accounts for test payments
- Verify order creation and capture
- Test error scenarios (insufficient funds, etc.)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Development Guidelines

- Follow existing code style and commenting practices
- Test all new features across different browsers
- Update documentation for any new features
- Ensure responsive design works on all screen sizes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support or questions:
- **Email:** info@lyricalsmile.com
- **Address:** R Torcato Jorge 10, 2675-359 Odivelas, Portugal
- **VAT:** 519012194

## 🙏 Acknowledgments

- PayPal for their excellent developer tools
- Placeholder images from [Placehold.co](https://placehold.co)
- Farming community for inspiration

---

**Lyrical Smile Unipessoal Lda** - Premium Farming Solutions Since 2025