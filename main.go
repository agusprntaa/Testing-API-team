package main

import (
	"fiber-jwt/config"
	"fiber-jwt/models"
	"fiber-jwt/routes"

	"github.com/gofiber/fiber/v2"
)

func main() {
	config.ConnectDB()

	config.DB.AutoMigrate(&models.User{}, &models.Produk{})

	app := fiber.New()

	routes.SetupRoutes(app)

	app.Listen(":8080")
}
