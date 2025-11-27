import * as React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import images from '../../../assets/images.jpg' // use your own image

export default function About() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        p: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: 600,
          textAlign: 'center',
          borderRadius: 3,
        }}
      >
        <img
          src={images}
          alt="Shop"
          style={{ width: '100%', borderRadius: '10px', marginBottom: '16px' }}
        />

        <Typography variant="h5" gutterBottom color="primary">
          About Our Shop
        </Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Welcome to <strong>Aura</strong> — your trusted online store for quality
          products at affordable prices. We aim to provide a smooth and secure shopping
          experience with fast delivery and excellent service.
        </Typography>
      </Paper>
    </Box>
  );
}
