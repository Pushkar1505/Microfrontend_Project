import React, { useEffect } from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    IconButton,
    Box
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CartList({ cartItems, onRemoveFromCart }) {
    if (!cartItems.length) {
        return (
            <Typography sx={{ mt: 4, textAlign: "center" }}>
                Your cart is empty
            </Typography>
        );
    }

    useEffect(() => {
        console.log("Cart Items from Host:", cartItems);
    }, [cartItems]);

    return (
        <Box sx={{ mt: 4, px: 3 }}>
            {cartItems.map(item => (
                <Card
                    key={item.id}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 3,
                        p: 2,
                        borderRadius: 2,
                        boxShadow: 3,
                        transition: "all 0.3s ease",
                        "&:hover": {
                            boxShadow: 6
                        }
                    }}
                >
                    <CardMedia
                        component="img"
                        image={item.image}
                        alt={item.title}
                        sx={{
                            width: 80,
                            height: 80,
                            objectFit: "contain",
                            mr: 3,
                            backgroundColor: "#f5f5f5",
                            borderRadius: 1,
                            p: 1
                        }}
                    />

                    <CardContent sx={{ flexGrow: 1, p: 0 }}>
                        <Typography variant="h6">{item.title}</Typography>
                        <Typography color="text.secondary">
                            ₹{item.price}
                        </Typography>
                        <Typography color="text.secondary">
                            Qty: {item.quantity}
                        </Typography>
                    </CardContent>

                    <IconButton
                        color="error"
                        onClick={() => onRemoveFromCart(item.id)}
                    >
                        <DeleteIcon />
                    </IconButton>
                </Card>
            ))}
        </Box>
    );
}
