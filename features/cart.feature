Feature: Gestión del carrito de compras
  Como usuario registrado de SauceDemo
  Quiero agregar productos al carrito
  Para poder realizar una compra

  Background:
    Given que el usuario está en la página de login
    And el usuario ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    And hace clic en el botón de iniciar sesión

  @smoke
  Scenario: Agregar un producto al carrito desde la página de productos
    When el usuario agrega el producto "Sauce Labs Backpack" al carrito
    Then el contador del carrito debería mostrar 1 producto

  Scenario: Agregar múltiples productos al carrito
    When el usuario agrega el producto "Sauce Labs Backpack" al carrito
    And el usuario agrega el producto "Sauce Labs Bike Light" al carrito
    Then el contador del carrito debería mostrar 2 productos

  Scenario: Ver los productos agregados en el carrito de compras
    Given el usuario agrega el producto "Sauce Labs Backpack" al carrito
    When el usuario navega al carrito de compras
    Then debería ver el producto "Sauce Labs Backpack" en el carrito

  @smoke
  Scenario: Completar el proceso de compra hasta la confirmación
    Given el usuario agrega el producto "Sauce Labs Backpack" al carrito
    And el usuario navega al carrito de compras
    When el usuario procede al checkout
    And el usuario completa la información de envío con nombre "John", apellido "Doe" y código postal "12345"
    And el usuario confirma el pedido
    Then debería ver el mensaje de confirmación de compra
