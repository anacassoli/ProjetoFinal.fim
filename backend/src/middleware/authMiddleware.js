// Importa a biblioteca JWT (JSON Web Token)
const jwt = require("jsonwebtoken");


/*MIDDLEWARE DE AUTENTICAÇÃO (VALIDAÇÃO DO TOKEN)*/
// Middleware = função que roda ANTES da rota principal
function verificarToken(req, res, next) {
// O frontend envia o token dentro do header "Authorization"
const header = req.headers.authorization;
if (!header || !header.startsWith("Bearer ")  ) {
return res.status(401).json({
mensagem: "Token não enviado"
});
}
const token = header.split(" ")[1];


//VALIDAR O TOKEN
try {
const decoded = jwt.verify(
token,
process.env.JWT_SECRET
);


// 5. TOKEN VÁLIDO → LIBERAR ACESSO    
req.user = decoded;
// Libera o fluxo para continuar para a rota final
next();
} catch {
return res.status(401).json({
mensagem: "Token inválido"
});
}
}



// EXPORTAÇÃO DO MIDDLEWARE
// Permite usar isso nas rotas protegidas, por exemplo:
// router.get("/questoes", verificarToken, listarTodas)
module.exports = { verificarToken };