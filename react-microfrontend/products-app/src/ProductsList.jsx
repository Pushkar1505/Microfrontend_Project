import React from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    Box
} from "@mui/material";
import products from "./data";

export default function ProductsList({ onAddToCart, cartItems }) {
    
    return (
        <Box
            sx={{
                mt: 4,
                px: 3,
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)"
                },
                gap: 3
            }}
        >
            {products.map(product => {
                const isAdded = cartItems.some(item => item.id === product.id);

                return (
                    <Card
                        key={product.id}
                        sx={{
                            borderRadius: 2,
                            boxShadow: 3,
                            transition: "all 0.3s ease",
                            "&:hover": {
                                boxShadow: 8,
                                transform: "translateY(-4px)"
                            }
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.title}
                            sx={{
                                height: 200,
                                objectFit: "contain",
                                p: 2,
                                backgroundColor: "#f5f5f5"
                            }}
                        />

                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                {product.title}
                            </Typography>

                            <Typography
                                variant="subtitle1"
                                color="text.secondary"
                                sx={{ mb: 2 }}
                            >
                                ₹{product.price}
                            </Typography>

                            <Button
                                fullWidth
                                variant={isAdded ? "outlined" : "contained"}
                                disabled={isAdded}
                                onClick={() => onAddToCart(product)}
                            >
                                {isAdded ? "Added to Cart" : "Add to Cart"}
                            </Button>
                        </CardContent>
                    </Card>
                );
            })}
        </Box>
    );
}
