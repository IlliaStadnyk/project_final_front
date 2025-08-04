export const API_URL =
    process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:8000/api';

export const IMGS_URL = (process.env.NODE_ENV === 'production') ? '/uploads/' : 'http://localhost:8000/uploads/';
// export const IMGS_URL = 'https://www.shutterstock.com/image-photo/book-open-pages-close-up-600nw-2562942291.jpg'