package controllers

import (
	"fiber-jwt/config"
	"fiber-jwt/models"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

var SECRET_KEY = "rahasia"

// REGISTER
func Register(c *fiber.Ctx) error {
	type RegisterInput struct {
		Name            string `json:"name"`
		Email           string `json:"email"`
		Password        string `json:"password"`
		ConfirmPassword string `json:"confirm_password"`
	}

	var input RegisterInput

	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error": "invalid input",
		})
	}

	if input.Password != input.ConfirmPassword {
		return c.Status(400).JSON(fiber.Map{
			"error": "password tidak cocok",
		})
	}

	hash, _ := bcrypt.GenerateFromPassword([]byte(input.Password), 10)

	user := models.User{
		Name:     input.Name,
		Email:    input.Email,
		Password: string(hash),
	}

	if err := config.DB.Create(&user).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error": "Gagal Register",
		})
	}

	return c.JSON(fiber.Map{
		"message": "Register Berhasil",
	})
}

// Login
func Login(c *fiber.Ctx) error {
	type LoginInput struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	var input LoginInput
	var user models.User

	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error": "invalid input",
		})
	}

	if err := config.DB.Where("email = ?", input.Email).First(&user).Error; err != nil {
		return c.Status(401).JSON(fiber.Map{
			"error": "user tidak ditemukan",
		})
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password)); err != nil {
		return c.Status(401).JSON(fiber.Map{
			"error": "password salah",
		})
	}

	token := jwt.New(jwt.SigningMethodHS256)

	claims := token.Claims.(jwt.MapClaims)
	claims["user_id"] = user.ID
	claims["exp"] = time.Now().Add(time.Hour * 72).Unix()

	t, err := token.SignedString([]byte(SECRET_KEY))
	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error": "Gagal Generate Token",
		})
	}

	return c.JSON(fiber.Map{
		"token": t,
	})
}
