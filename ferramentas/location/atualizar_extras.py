#!/usr/bin/env python3
"""
atualizar_extras.py
Enriquece ferramentas/location/cidades-extra.json com a base do IBGE
(população, área, densidade, PIB, micro/mesorregião, regiões imediata/intermediária)
para municípios e estados. Só usa a biblioteca padrão. Precisa de internet
(roda no GitHub Actions: workflow atualizar-extras.yml).

Formato do arquivo (posições fixas, só se acrescenta no fim):
  c[UF][nome-normalizado] = [ibge, lat, lon, ddd, capital, fuso,
                             pop, area, dens, pib_mil_reais, pib_ano,
                             microrregiao, mesorregiao, regiao_imediata, regiao_intermediaria]
  e[UF] = [ibge, lat, lon, pop, area, dens, pib_mil_reais, pib_ano]
"""
import json, sys, time, urllib.request
from pathlib import Path

ARQ = Path(__file__).parent / "cidades-extra.json"
BASE = "https://servicodados.ibge.gov.br/api"

def get(url):
    for t in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Projeto-NC/atualizar_extras"})
            with urllib.request.urlopen(req, timeout=240) as r:
                return json.load(r)
        except Exception as e:
            print(f"  tentativa {t+1} falhou: {e}", file=sys.stderr)
            time.sleep(5 * (t + 1))
    raise SystemExit(f"Falha ao ler {url}")

def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return None

def agregado(tabela, variaveis, nivel, periodo):
    """-> ({variavel: {id_localidade: valor}}, {variavel: periodo})"""
    url = f"{BASE}/v3/agregados/{tabela}/periodos/{periodo}/variaveis/{'|'.join(variaveis)}?localidades={nivel}[all]"
    out, per = {}, {}
    for v in get(url):
        vid = str(v["id"]); out[vid] = {}
        for res in v.get("resultados", []):
            for s in res.get("series", []):
                serie = s.get("serie") or {}
                if not serie:
                    continue
                ano = sorted(serie)[-1]
                val = num(serie[ano])
                if val is not None:
                    out[vid][int(s["localidade"]["id"])] = val
                    per[vid] = ano
    return out, per

def nome(d, *chaves):
    for c in chaves:
        d = (d or {}).get(c)
    return (d or "") if isinstance(d, str) else ""

def main():
    ex = json.load(open(ARQ, encoding="utf-8"))

    print("Municípios (regiões)…")
    divs = {}
    for m in get(f"{BASE}/v1/localidades/municipios"):
        mi = m.get("microrregiao") or {}
        im = m.get("regiao-imediata") or {}
        divs[int(m["id"])] = [
            nome(mi, "nome"), nome(mi, "mesorregiao", "nome"),
            nome(im, "nome"), nome(im, "regiao-intermediaria", "nome"),
        ]

    print("População, área e densidade (Censo 2022)…")
    cen_m, _ = agregado(4714, ["93", "6318", "614"], "N6", "-1")
    cen_e, _ = agregado(4714, ["93", "6318", "614"], "N3", "-1")
    print("PIB…")
    pib_m, pp_m = agregado(5938, ["37"], "N6", "-1")
    pib_e, pp_e = agregado(5938, ["37"], "N3", "-1")

    def i(v):
        return int(v) if v is not None else ""
    def f(v, n=2):
        return round(v, n) if v is not None else ""

    n_c = 0
    for uf, cidades in ex["c"].items():
        for chave, a in cidades.items():
            cod = a[0]
            a[6:] = [
                i(cen_m["93"].get(cod)), f(cen_m["6318"].get(cod), 3), f(cen_m["614"].get(cod)),
                i(pib_m["37"].get(cod)), pp_m.get("37", ""),
                *divs.get(cod, ["", "", "", ""]),
            ]
            n_c += 1
    for uf, a in ex["e"].items():
        cod = a[0]
        a[3:] = [i(cen_e["93"].get(cod)), f(cen_e["6318"].get(cod), 3), f(cen_e["614"].get(cod)),
                 i(pib_e["37"].get(cod)), pp_e.get("37", "")]

    com_pop = sum(1 for c in ex["c"].values() for a in c.values() if a[6] != "")
    print(f"Entradas de cidade: {n_c} · com população: {com_pop}")
    if com_pop < 5000:
        raise SystemExit("Menos de 5.000 cidades com população — API mudou? Arquivo NÃO foi alterado.")
    json.dump(ex, open(ARQ, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("cidades-extra.json atualizado.")

if __name__ == "__main__":
    main()
