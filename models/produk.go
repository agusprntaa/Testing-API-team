package models

import (
	"gorm.io/gorm"
)

type Produk struct {
	gorm.Model
	Name  string `json:"name validate:"required"`
	Price int    `json:"price validate:"required"`
}
