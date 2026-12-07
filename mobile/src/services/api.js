
import AsyncStorage from '@react-native-async-storage/async-storage';

// URL base da API publicada na Vercel
const BASE_URL = "https://projetofinalfim-kappa.vercel.app/api";

// Função responsável por realizar o login do usuário
export async function login(email, password) {
    // Envia os dados de acesso para a API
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
// Verifica se o login foi realizado corretamente
    if (!res.ok) {
        throw new Error("Erro no login");
    }
// Recebe os dados retornados pela API
    const data = await res.json();
 // Salva o token de autenticação no armazenamento local
    await AsyncStorage.setItem("jwtToken", data.token);
    return data;
}
// Função responsável por recuperar o token e montar os cabeçalhos das requisições
async function getHeaders() {
    const token = await AsyncStorage.getItem("jwtToken");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
}
// Busca todas as questões disponíveis na API
export async function getAll() {
    const res = await fetch(`${BASE_URL}/vestibular`, {
        headers: await getHeaders()
    });

    if (!res.ok) throw new Error("Erro ao buscar questões");

    return res.json();
}
// Busca questões de acordo com o tema selecionado
export async function getByTema(tema) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/tema/${encodeURIComponent(tema)}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar tema");

    return res.json();
}
// Busca questões de acordo com o ano informado
export async function getByAno(ano) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/ano/${ano}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar ano");

    return res.json();
}
// Busca questões de acordo com o vestibular selecionado
export async function getByVestibular(vestibular) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/vestibular/${encodeURIComponent(vestibular)}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar vestibular");

    return res.json();
}
