// Importa a biblioteca JWT (JSON Web Token)
const jwt = require("jsonwebtoken");

const AUTH_USER = process.env.AUTH_USER;
const AUTH_PASSWORD = process.env.AUTH_PASSWORD;


/*FUNÇÃO DE LOGIN*/
function login(req, res) {
// Pega os dados que o frontend enviou no corpo da requisição (body)
const { email, password } = req.body;
if (!email || !password) {
return res.status(400).json({
mensagem: "E-mail e senha obrigatórios"
});
}
if (email !== AUTH_USER || password !== AUTH_PASSWORD ) {
return res.status(401).json({
mensagem: "Credenciais inválidas"
});
}
const token = jwt.sign(
{ email }, 
process.env.JWT_SECRET, 
{ expiresIn: "2h" } 
);

return res.json({
token
});
}

module.exports = { login };