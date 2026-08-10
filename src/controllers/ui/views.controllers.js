const path = require("node:path")
const { readJSONFile } = require("../../helpers/fileManager.js")

const STORE_NAME = "MiniShop"
const WELCOME_MESSAGE = "Descubre nuestras ofertas y productos más populares."

const renderHome = async (req, res) => {
    const productos = await readJSONFile(path.join(__dirname, "../../models/products.models.json"))

    res.render('home', {
        storeName: STORE_NAME,
        welcomeMessage: WELCOME_MESSAGE,
        products: productos
    });
}

const renderAbout = (req, res) => {
    res.render('about', {
        storeName: STORE_NAME
    });
}

const renderContacto = (req, res) => {
    res.render('contact', { storeName: STORE_NAME });
}

const handleContacto = (req, res) => {
    const { nombre } = req.body
    res.render('success', {
        storeName: STORE_NAME,
        nombre: nombre || 'Cliente'
    })
}

const renderCrearProducto = (req, res) => {
    res.render('crearProducto', { storeName: STORE_NAME });
}

const handleMethodNotAllowed = (req, res) => {
    res.status(405).send('Método no permitido')
}

module.exports = {
    renderHome,
    renderAbout,
    renderContacto,
    handleContacto,
    renderCrearProducto,
    handleMethodNotAllowed
}