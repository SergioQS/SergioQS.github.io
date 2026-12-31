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

Primero una tabla y luego las gráficas a 20 y 30 años.

| Tasa mensual | Equivalente anual | 5 años |   10 años |     20 años |         30 años |
| -----------: | ----------------: | -----: | --------: | ----------: | --------------: |
|         0.5% |             6.17% |  1.35x |     1.82x |       3.31x |           6.02x |
|         1.0% |            12.68% |  1.82x |     3.30x |      10.89x |          35.95x |
|         1.5% |            19.56% |  2.44x |     5.97x |      35.63x |         212.70x |
|         2.0% |            26.82% |  3.28x |    10.77x |     115.89x |       1,247.56x |
|         3.0% |            42.58% |  5.89x |    34.71x |   1,204.85x |      41,821.62x |
|         4.0% |            60.10% | 10.52x |   110.66x |  12,246.20x |      1,355,196x |
|         6.0% |           101.22% | 32.99x | 1,088.19x |  1,184,153x |  1,288,580,323x |
|         7.0% |           125.22% | 57.95x | 3,357.79x | 11,274,743x | 37,858,200,475x |

<div class="figure-grid">

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-1.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-2.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-3.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-4.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-5.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-6.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-7.png" class="img-fluid rounded z-depth-1" zoomable=true %}

{% include figure.liquid path="assets/img/posts/grafica-a61e4d-myawrpzy-8.png" class="img-fluid rounded z-depth-1" zoomable=true %}

</div>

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

    etiqueta_20 = f"Año 20: {valor_20:,.2f}x" if valor_20 < 1e6 else f"Año 20: {valor_20:.2e}x"
    ax.annotate(
        etiqueta_20,
        xy=(20, valor_20),
        xytext=(-10, 12),
        textcoords="offset points",
        ha="right",
        va="bottom",
        fontsize=9.5,
        fontweight="bold",
        color="#d95f02",
        bbox=dict(boxstyle="round,pad=0.25", fc="white", ec="#d95f02", alpha=0.9),
    )

    ax.set_title(f"Interés compuesto a 30 años ({r*100:.1f}% mensual) — Final: {valor_30:.2e}x" if valor_30 >= 1e6 else f"Interés compuesto a 30 años ({r*100:.1f}% mensual)")
    ax.set_xlabel("Años")
    ax.set_ylabel("Múltiplo del capital inicial")
    ax.set_xlim(0, 30)
    ax.grid(True, which="both", linestyle=":", alpha=0.5)
    ax.legend(loc="upper left")

    plt.tight_layout()
    nombre_archivo = salida / f"compuesto_{str(r*100).replace('.', '_')}_pct.png"
    plt.savefig(nombre_archivo)
    plt.close(fig)
```

</details>
