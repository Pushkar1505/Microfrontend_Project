import React, { useEffect, useState } from "react";
import {
    List,
    ListItem,
    ListItemText,
    IconButton,
    Typography,
    Paper
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const CartList = () => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const handler = (e) => {
            setCart((prev) => [...prev, e.detail]);
        };

        window.addEventListener("ADD_TO_CART", handler);
        return () => window.removeEventListener("ADD_TO_CART", handler);
    }, []);

    const removeItem = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    return (
        <Paper sx={{ padding: 2 }}>
            <Typography variant="h5" gutterBottom>
                Cart Items
            </Typography>

            {cart.length === 0 && (
                <Typography>No items in cart</Typography>
            )}

            <List>
                {cart.map((item, index) => (
                    <ListItem
                        key={index}
                        secondaryAction={
                            <IconButton onClick={() => removeItem(item.id)}>
                                <DeleteIcon />
                            </IconButton>
                        }
                    >
                        <ListItemText
                            primary={item.name}
                            secondary={`₹${item.price}`}
                        />
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
};

export default CartList;
