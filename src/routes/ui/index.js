const {
    renderContacto,
    renderHome,
    renderCrearProducto,
    renderAbout,
    handleContacto,
    handleMethodNotAllowed
} = require("../../controllers/ui/views.controllers.js")
const express = require("express")
const router = express.Router()

router.route('/').get(renderHome).all(handleMethodNotAllowed)
router.route('/about').get(renderAbout).all(handleMethodNotAllowed)
router.route('/contact').get(renderContacto).post(handleContacto).all(handleMethodNotAllowed)
router.route('/crear-producto').get(renderCrearProducto).all(handleMethodNotAllowed)

module.exports = {
    uiRoutes: router
}
