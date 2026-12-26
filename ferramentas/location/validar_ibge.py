#!/usr/bin/env python3
"""
validar_ibge.py
Compara a taxonomia (location.json) com a lista oficial de municípios do IBGE
e gera VALIDACAO_IBGE.md com o que falta, o que sobra e as diferenças.

USO
  python validar_ibge.py                 # baixa do IBGE (servicodados.ibge.gov.br)
  python validar_ibge.py --json arq.json # usa um JSON no formato da API do IBGE (teste/offline)

Saída: VALIDACAO_IBGE.md (na pasta do script). Código de saída 0 sempre;
a linha "DIVERGENCIAS=<n>" no stdout é lida pelo workflow.
Só usa a biblioteca padrão do Python.
"""
import json, re, sys, unicodedata, urllib.request
from pathlib import Path

AQUI = Path(__file__).parent
URL = "https://servicodados.ibge.gov.br/api/v1/localidades/municipios"

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()

def uf_de(m):
    try:
        return m["microrregiao"]["mesorregiao"]["UF"]["sigla"]
    except (KeyError, TypeError):
        return m["regiao-imediata"]["regiao-intermediaria"]["UF"]["sigla"]

def carregar_ibge(args):
    if "--json" in args:
        dados = json.load(open(args[args.index("--json") + 1], encoding="utf-8"))
    else:
        req = urllib.request.Request(URL, headers={"User-Agent": "Projeto-NC/validar_ibge"})
        with urllib.request.urlopen(req, timeout=120) as r:
            dados = json.load(r)
    return [(m["nome"], uf_de(m)) for m in dados]

def main():
    oficial = carregar_ibge(sys.argv[1:])
    loc = json.load(open(AQUI / "location.json", encoding="utf-8"))
    tax = [(c["label"], c["uf"]) for c in loc["cidade"]]

    of_k = {(norm(n), u): n for n, u in oficial}
    tx_k = {(norm(n), u): n for n, u in tax}
    faltam = sorted((u, n) for (k, u), n in of_k.items() if (k, u) not in tx_k)
    sobram = sorted((u, n) for (k, u), n in tx_k.items() if (k, u) not in of_k)

    L = ["# Validação da taxonomia × IBGE", "",
         f"- Municípios no IBGE: **{len(oficial)}**",
         f"- Cidades na taxonomia: **{len(tax)}**",
         f"- Faltam na taxonomia: **{len(faltam)}**",
         f"- Na taxonomia e fora do IBGE (grafia diferente, UF errada ou nome inexistente): **{len(sobram)}**", ""]
    if faltam:
        L += ["## Faltam na taxonomia (ADICIONAR)", "", "| UF | Município |", "|---|---|"] + [f"| {u} | {n} |" for u, n in faltam] + [""]
    if sobram:
        L += ["## Só na taxonomia (revisar)", "", "| UF | Nome na taxonomia |", "|---|---|"] + [f"| {u} | {n} |" for u, n in sobram] + [""]
    if not faltam and not sobram:
        L += ["Tudo em dia ✅", ""]
    (AQUI / "VALIDACAO_IBGE.md").write_text("\n".join(L), encoding="utf-8")
    print(f"IBGE={len(oficial)} taxonomia={len(tax)} faltam={len(faltam)} sobram={len(sobram)}")
    print(f"DIVERGENCIAS={len(faltam) + len(sobram)}")

if __name__ == "__main__":
    main()
