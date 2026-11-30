
/* URL BASE DA API */

// Endereço do backend publicado na Vercel
const BASE_URL = "https://projetofinalfim-kappa.vercel.app/api";


/* LOGIN */

// Envia email e senha para o backend
export async function login(email, password) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    if (!res.ok) {
        throw new Error("Erro no login");
    }

    const data = await res.json();

    // Salva o token no armazenamento do navegador
    localStorage.setItem("jwtToken", data.token);

    return data;
}


/* HEADERS DE AUTENTICAÇÃO */

// Monta os headers necessários para acessar rotas protegidas
async function getHeaders() {

    // Recupera o token salvo após o login
    const token = localStorage.getItem("jwtToken");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
}


/* BUSCAR TODAS AS QUESTÕES */

export async function getAll() {
    const res = await fetch(`${BASE_URL}/vestibular`, {
        headers: await getHeaders()
    });

    if (!res.ok) {
        throw new Error("Erro ao buscar questões");
    }

    return res.json();
}


/* BUSCAR QUESTÕES POR TEMA */

export async function getByTema(tema) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/tema/${encodeURIComponent(tema)}`,
        {
            headers: await getHeaders()
        }
    );

    if (!res.ok) {
        throw new Error("Erro ao buscar tema");
    }

    return res.json();
}


/* BUSCAR QUESTÕES POR ANO */

export async function getByAno(ano) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/ano/${ano}`,
        {
            headers: await getHeaders()
        }
    );

    if (!res.ok) {
        throw new Error("Erro ao buscar ano");
    }

    return res.json();
}


/* BUSCAR QUESTÕES POR VESTIBULAR */

export async function getByVestibular(vestibular) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/vestibular/${encodeURIComponent(vestibular)}`,
        {
            headers: await getHeaders()
        }
    );

    if (!res.ok) {
        throw new Error("Erro ao buscar vestibular");
    }

    return res.json();
}
