
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = "https://projetofinalfim-kappa.vercel.app/api";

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

    await AsyncStorage.setItem("jwtToken", data.token);

    return data;
}

async function getHeaders() {
    const token = await AsyncStorage.getItem("jwtToken");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
}

export async function getAll() {
    const res = await fetch(`${BASE_URL}/vestibular`, {
        headers: await getHeaders()
    });

    if (!res.ok) throw new Error("Erro ao buscar questões");

    return res.json();
}

export async function getByTema(tema) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/tema/${encodeURIComponent(tema)}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar tema");

    return res.json();
}

export async function getByAno(ano) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/ano/${ano}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar ano");

    return res.json();
}

export async function getByVestibular(vestibular) {
    const res = await fetch(
        `${BASE_URL}/vestibular/buscar/vestibular/${encodeURIComponent(vestibular)}`,
        { headers: await getHeaders() }
    );

    if (!res.ok) throw new Error("Erro ao buscar vestibular");

    return res.json();
}
