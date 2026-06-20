Feature: Inicio de sesión
  Como usuario registrado de SauceDemo
  Quiero iniciar sesión en la aplicación
  Para acceder a mi catálogo de productos

  Background:
    Given que el usuario está en la página de login

  @smoke
  Scenario: Inicio de sesión exitoso con credenciales válidas
    When el usuario ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    And hace clic en el botón de iniciar sesión
    Then debería ver la página de productos
    And el título de la página debería ser "Products"

  Scenario: Inicio de sesión fallido con credenciales inválidas
    When el usuario ingresa el usuario "usuario_invalido" y la contraseña "clave_invalida"
    And hace clic en el botón de iniciar sesión
    Then debería ver un mensaje de error que contiene "do not match any user in this service"

  @regression
  Scenario Outline: Inicio de sesión con distintos usuarios inválidos o bloqueados
    When el usuario ingresa el usuario "<usuario>" y la contraseña "<clave>"
    And hace clic en el botón de iniciar sesión
    Then debería ver un mensaje de error que contiene "<mensajeError>"

    Examples:
      | usuario          | clave        | mensajeError                              |
      | locked_out_user  | secret_sauce | Sorry, this user has been locked out      |
      | standard_user    | clave_mala   | do not match any user in this service     |
