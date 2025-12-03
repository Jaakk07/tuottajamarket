require('dotenv').config();
const express = require('express');
const { supabase } = require('./database.js');
const cors = require('cors')

console.log('server starting...')
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

app.get('/products', async (request, response) => {
    const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('category_id', {ascending: true});


    if (error) {
        console.error('Error fetching products:', error)
        return response.status(500).json({ error: 'Database error'});
    }

response.json(data);
});

app.get('/categories', async (request, response) => {
    const { data, error } = await supabase.from('categories').select('*');

    if (error) {
        console.error('Error fetching categories:', error)
        return response.status(500).json({ error: 'Database error'});
    }

response.json(data);
});

app.post('/orders', async (request, response) => {
    const { session, name, email, phone, datetime } = request.body;

    const { data, error } = await supabase
    .from('orders')
    .insert([{ session, name, email, phone, datetime}])
    .select()
    .single();

    if (error) {
        console.error('Error creating order:', error)
        return response.status(500).json({ error: 'Database error'});
    }

    response.status(201).json(data);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});