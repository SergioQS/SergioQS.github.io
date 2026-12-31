---
layout: post
title: Aprendizajes de finanzas personales e inversión
date: 2026-12-30 18:12:00-0500
description: En este proyecto documento los aprendizajes que me deja invertir en
  la bolsa y conceptos clave que identfico en el camino o quisiera documentar.
categories: projects
tags: Finanzas Finance Stocks Market Options ROI PersonalFinance
published: true
related_posts: false
citation: true
---

#Conceptos que he apendido

¿Cuanto retorno mensual es suficiente para catalogar algo como un buen negocio?

Traducir rendimientos mensuales de 1%, 2%, 3%, 4%, 6% a anuales:

Para empezar veamos un ejemplo: un 1% mensual por 12 meses corresponde a $1.01^{12} \approx 1.1268$ es decir $12.68%$E.A. Un rendimiento similar al de un buen CDT o incluso mayor. dependiendo de la inflación anual, que en 2026 en pesos se estima a un valor entre $6.7%$ y $7.1%$ y para el dolar en un valor entre $3.4%$ y $3.7%$ tomando los valores más altos de estos rangos de inflación podríamos concluir que este escenario da un $5%$ para el peso y un $8%$ para el dolar.

Haciendo la misma cuenta, tenemos la siguiente tabla de ganancias después de la inflación para los demás rendimientos mensuales:

| Rendimiento mensual | Tasa E.A. | Real COP ($\pi = 7.1\%$) | Real USD ($\pi = 3.7\%$) |
| ------------------- | --------: | -----------------------: | -----------------------: |
| 0.5%                |     6.17% |                   -0.87% |                    2.38% |
| 1.0%                |    12.68% |                    5.21% |                    8.66% |
| 1.5%                |    19.56% |                   11.63% |                   15.29% |
| 2.0%                |    26.82% |                   18.42% |                   22.30% |
| 3.0%                |    42.58% |                   33.12% |                   37.49% |
| 4.0%                |    60.10% |                   49.49% |                   54.39% |
| 6.0%                |   101.22% |                   87.88% |                   94.04% |
| 7.0%                |   125.22% |                  110.29% |                  117.18% |

Al hacer un negocio se busca multiplicar el dinero invertido, esta tabla nos da un mapa de qué negocios pueden catalogarse como buenos teniendo en cuenta solo sus rendimientos mensuales.

¿Cuál es el poder real del interés compuesto en el tiempo ?

voy a proponer algunos ejemplos para ganar intuición sobre el interés compuesto y qué tan bajos pueden ser los rendimientos mensuales de un negocio y aún así escalar a 20 años de manera satisfactoria.

Empecemos con el calculo de componer a 20 y 30 años para los intereses de la tabla anterior. Puede intuirse que encontrar un negocio que rente Más de 4% mensual y sea sostenible en el tiempo es algo muy difícil, pero vale la pena ver qué tanto cambia el panorama con cada uno de estos porcentajes.

Primero una tabla y luego las gráficas a 20 y 30 años

<details class="figure-code">
<summary><span class="l-es" lang="es">Ver código</span><span class="l-en" lang="en">Show code</span></summary>

````python
```python
rates_m = [0.005, 0.01, 0.015, 0.02, 0.03, 0.04, 0.06, 0.07]
rows = []
for r in rates_m:
    m20 = (1 + r) ** (12 * 20)
    m30 = (1 + r) ** (12 * 30)
    rows.append((r * 100, m20, m30))
    print(f"{r*100:4.1f}% -> 20y: {m20:,.4f}x | 30y: {m30:,.4f}x")


```

```text
 0.5% -> 20y: 3.3102x | 30y: 6.0226x
 1.0% -> 20y: 10.8926x | 30y: 35.9496x
 1.5% -> 20y: 35.6328x | 30y: 212.7038x
 2.0% -> 20y: 115.8887x | 30y: 1,247.5611x
 3.0% -> 20y: 1,204.8526x | 30y: 41,821.6241x
 4.0% -> 20y: 12,246.2024x | 30y: 1,355,196.1137x
 6.0% -> 20y: 1,184,152.5745x | 30y: 1,288,580,323.1799x
 7.0% -> 20y: 11,274,742.8243x | 30y: 37,858,200,475.4086x


```

Asumiendo capital inicial normalizado $C_0 = 1$ (multiplicador $M(t) = (1 + r_m)^{12t}$), aquí tienes primero la tabla sencilla a 20 y 30 años y luego el código Markdown con Python y `matplotlib` para generar **una gráfica independiente por cada tasa** a 30 años, con línea vertical y anotación numérica en el año 20.

### Tabla de capital acumulado (interés compuesto mensual)

| Rendimiento mensual | Total 20 años ($12 \times 20$ meses) | Total 30 años ($12 \times 30$ meses) |
| --- | --- | --- |
| 0.5% | $3.31\times$ | $6.02\times$ |
| 1.0% | $10.89\times$ | $35.95\times$ |
| 1.5% | $35.63\times$ | $212.70\times$ |
| 2.0% | $115.89\times$ | $1{,}247.56\times$ |
| 3.0% | $1{,}204.85\times$ | $41{,}821.62\times$ |
| 4.0% | $12{,}246.20\times$ | $1{,}355{,}196.11\times$ |
| 6.0% | $1{,}184{,}152.57\times$ | $1{,}288{,}580{,}323.18\times$ |
| 7.0% | $11{,}274{,}742.82\times$ | $37{,}858{,}200{,}475.41\times$ |

> Nota de escala: si quieres multiplicar por un monto concreto (por ejemplo, COP o USD), basta escalar cada celda por $C_0$. En tasas $\ge 3\%$ mensual, la escala logarítmica en el eje $Y$ evita que el tramo de 0–20 años quede aplastado frente al año 30.

### Código Markdown con Python y `matplotlib` (una gráfica por rendimiento)
````

</details>

<details class="figure-code">
<summary><span class="l-es" lang="es">Ver código</span><span class="l-en" lang="en">Show code</span></summary>

```python
from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np

tasas_mensuales = [0.005, 0.01, 0.015, 0.02, 0.03, 0.04, 0.06, 0.07]
capital_inicial = 1.0  # Cambia a tu monto inicial si deseas valores absolutos
anos = np.linspace(0, 30, 361)  # Resolución mensual (30 * 12 = 360 meses)

salida = Path("graficas_interes_compuesto")
salida.mkdir(exist_ok=True)

for r in tasas_mensuales:
    meses = anos * 12.0
    trayectoria = capital_inicial * ((1.0 + r) ** meses)
    valor_20 = capital_inicial * ((1.0 + r) ** (12 * 20))
    valor_30 = trayectoria[-1]

    fig, ax = plt.subplots(figsize=(8, 4.5), dpi=150)
    ax.plot(anos, trayectoria, linewidth=2.2, label=f"r = {r*100:.1f}% mensual")

    # Línea vertical en el año 20 y marcador numérico
    ax.axvline(20, linestyle="--", linewidth=1.3, color="#d95f02")
    ax.scatter([20], [valor_20], color="#d95f02", zorder=5)

    # Escala logarítmica a partir de 3% mensual para mantener legibilidad
    usar_log = r >= 0.03
    if usar_log:
        ax.set_yscale("log")

    etiqueta_20 = f"Año 20: {valor_20:,.2f}x" if valor_20 < 1e6 else f"Año 20: {valor_20:.2e}x"
    ax.annotate(
        etiqueta_20,
        xy=(20, valor_20),
        xytext=(20.8, valor_20),
        textcoords="data",
        ha="left",
        va="center",
        fontsize=9.5,
        fontweight="bold",
        color="#d95f02",
        bbox=dict(boxstyle="round,pad=0.25", fc="white", ec="#d95f02", alpha=0.9),
    )

    ax.set_title(f"Interés compuesto a 30 años ({r*100:.1f}% mensual) — Final: {valor_30:.2e}x" if valor_30 >= 1e6 else f"Interés compuesto a 30 años ({r*100:.1f}% mensual)")
    ax.set_xlabel("Años")
    ax.set_ylabel("Múltiplo del capital inicial (log)" if usar_log else "Múltiplo del capital inicial")
    ax.set_xlim(0, 30)
    ax.grid(True, which="both", linestyle=":", alpha=0.5)
    ax.legend(loc="upper left")

    plt.tight_layout()
    nombre_archivo = salida / f"compuesto_{str(r*100).replace('.', '_')}_pct.png"
    plt.savefig(nombre_archivo)
    plt.close(fig)
```

</details>
