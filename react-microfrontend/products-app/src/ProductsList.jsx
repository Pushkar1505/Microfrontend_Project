import React from "react";
import { Card, CardContent, Button, Typography, Grid } from "@mui/material";

const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 }
];

export default function ProductsList() {
    const addToCart = (product) => {
        window.dispatchEvent(
            new CustomEvent("ADD_TO_CART", { detail: product })
        );
    };

    return (
        <Grid container spacing={2}>
            {products.map((p) => (
                <Grid item xs={12} md={4} key={p.id}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6">{p.name}</Typography>
                            <Typography>₹{p.price}</Typography>
                            <Button
                                variant="contained"
                                sx={{ mt: 1 }}
                                onClick={() => addToCart(p)}
                            >
                                Add to Cart
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}
