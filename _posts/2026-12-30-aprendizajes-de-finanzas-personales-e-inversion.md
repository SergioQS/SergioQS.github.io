---
layout: post
title: Aprendizajes de finanzas personales e inversión
date: 2026-12-30 18:12:00-0500
description: En este proyecto documento los aprendizajes que me deja invertir en
  la bolsa y conceptos clave que identifico en el camino o quisiera documentar.
categories: projects
tags: Finanzas Finance
published: true
related_posts: false
citation: true
collapsible: true
---

## Conceptos que he aprendido

### Reflexiones y algunas preguntas que me he hecho

#### ¿Cuánto retorno mensual es suficiente para catalogar algo como un buen negocio?

Para empezar veamos un ejemplo: un 1% mensual suena poco, pero si se compone durante 12 meses corresponde a $1.01^{12} \approx 1.1268$, es decir, $12.68\%$ E.A. Un rendimiento similar al de un buen CDT en Colombia o incluso mayor.

La inflación del peso colombiano en 2026 se estima en un valor entre $6.7\%$ y $7.1\%$ (a 31 de diciembre aún no está la cifra exacta) y para el dólar en un valor entre $3.4\%$ y $3.7\%$. Tomando los valores más altos de estos rangos, concluimos que este $1\%$ genera un $5\%$ para el peso y un $8.66\%$ para el dólar.

Haciendo la misma cuenta, tenemos las siguientes ganancias después de la inflación para otros valores de rendimiento mensual:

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

A un año, el dinero se duplicaría después de la inflación con un rendimiento mensual sostenido poco mayor al $6\%$

#### ¿Si empezaras con 1000 USD, cuántas veces necesitarías duplicar tu dinero para tener un billón de dólares 1.000.000'000.000 ("trillion" en inglés)?

$$
\begin{aligned}
1000 \times 2^n &= 10^{12} \\
2^n &= 10^{9} \\
n &= \log_2(10^{9}) \approx 29.9
\end{aligned}
$$

#### ¿Cuál es el poder real del interés compuesto en el tiempo?

Revisemos el ejemplo del ETF S&P 500, tomando su promedio E.A. de ganancias.

Desde 1928, el S&P 500 ha rentado en promedio un $10\%$ anual reinvirtiendo los dividendos, y la inflación promedio del dólar en ese mismo periodo ha sido del $3\%$ ([fuente](https://wealthvieu.com/investing/stocks/average-stock-market-return/)). Al descontar esa inflación queda un rendimiento real de $1.10 / 1.03 - 1 \approx 6.8\%$ anual, que corresponde a $r = (1.10 / 1.03)^{1/12} - 1 \approx 0.55\%$ mensual.

Si aportamos 100 USD al final de cada mes durante 30 años, subiendo el aporte con la inflación, habremos puesto 36,000 USD de hoy y tendríamos:

$$100 \cdot \frac{(1 + r)^{360} - 1}{r} \approx 112{,}642 \text{ USD de hoy}$$

{% include compound_interest.liquid %}
