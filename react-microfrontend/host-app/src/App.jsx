import React, { useState, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Typography,Badge, Box } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const Products = React.lazy(() => import("products/ProductsList"));
const Cart = React.lazy(() => import("cart/CartList"));

export default function App() {

    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
    };

    const removeFromCart = (productId) => {
        setCartItems(prev =>
            prev.filter(item => item.id !== productId)
        );
    };
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );
    
    return (
        <BrowserRouter>
            <AppBar
                position="sticky"
                sx={{
                    boxShadow: 4,
                    mb: 2
                }}
            >
                <Toolbar>
                    <Typography
                        component={Link}
                        to="/products"
                        sx={{
                            color: "white",
                            textDecoration: "none",
                            fontWeight: 600,
                            mr: 3,
                            display: "inline-flex",
                            alignItems: "center",
                            transition: "all 0.25s ease",
                            "&:hover": {
                                transform: "scale(1.08)",
                                opacity: 0.9
                            },
                            "&:active": {
                                transform: "scale(0.95)"
                            }
                        }}
                    >
                        PRODUCTS
                    </Typography>

                    <Box sx={{ flexGrow: 1 }} />

                    <Typography
                        component={Link}
                        to="/cart"
                        sx={{
                            color: "white",
                            textDecoration: "none",
                            fontWeight: 600
                        }}
                    >
                        <Badge badgeContent={cartCount} color="error" sx={{
                            "& .MuiBadge-badge": {
                                animation: "pulse 0.4s ease-in-out"
                            }
                        }}>
                            <ShoppingCartIcon />
                        </Badge>
                    </Typography>
                </Toolbar>
            </AppBar>

            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route
                        path="/products"
                        element={
                            <Products
                                onAddToCart={addToCart}
                                cartItems={cartItems}
                            />
                        }
                    />
                    <Route
                        path="/cart"
                        element={<Cart cartItems={cartItems}
                            onRemoveFromCart={removeFromCart} />}
                    />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
