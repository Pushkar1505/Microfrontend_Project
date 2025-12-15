import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Container } from "@mui/material";

const ProductsApp = lazy(() => import("products/ProductsList"));
const CartApp = lazy(() => import("cart/CartList"));

const App = () => {
    return (
        <BrowserRouter>
            <AppBar position="static">
                <Toolbar>
                    <Button color="inherit" component={Link} to="/products">
                        Products
                    </Button>
                    <Button color="inherit" component={Link} to="/cart">
                        Cart
                    </Button>
                </Toolbar>
            </AppBar>

            <Container sx={{ mt: 2 }}>
                <Suspense fallback={<div>Loading...</div>}>
                    <Routes>
                        <Route path="/products" element={<ProductsApp />} />
                        <Route path="/cart" element={<CartApp />} />
                        <Route path="*" element={<ProductsApp />} />
                    </Routes>
                </Suspense>
            </Container>
        </BrowserRouter>
    );
};

export default App;
