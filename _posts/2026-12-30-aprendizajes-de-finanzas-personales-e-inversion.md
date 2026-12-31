---
layout: post
title: Aprendizajes de finanzas personales e inversión
date: 2026-12-30 18:12:00-0500
description: En este proyecto documento los aprendizajes que me deja invertir en
  la bolsa y conceptos clave que identifico en el camino o quisiera documentar.
categories: projects
tags: Finanzas Finance Stocks Market Options ROI PersonalFinance
published: true
related_posts: false
citation: true
---

## Conceptos que he aprendido

¿Cuánto retorno mensual es suficiente para catalogar algo como un buen negocio?

Traducir rendimientos mensuales de 1%, 2%, 3%, 4%, 6% a anuales:

Para empezar veamos un ejemplo: un 1% mensual por 12 meses corresponde a $1.01^{12} \approx 1.1268$, es decir, $12.68\%$ E.A. Un rendimiento similar al de un buen CDT o incluso mayor, dependiendo de la inflación anual, que en 2026 en pesos se estima en un valor entre $6.7\%$ y $7.1\%$ y para el dólar en un valor entre $3.4\%$ y $3.7\%$. Tomando los valores más altos de estos rangos de inflación, podríamos concluir que este escenario da un $5\%$ para el peso y un $8.66\%$ para el dólar.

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

Al hacer un negocio se busca multiplicar el dinero invertido; esta tabla nos da un mapa de qué negocios pueden catalogarse como buenos teniendo en cuenta solo sus rendimientos mensuales.

¿Cuál es el poder real del interés compuesto en el tiempo?

Voy a proponer algunos ejemplos para ganar intuición sobre el interés compuesto y qué tan bajos pueden ser los rendimientos mensuales de un negocio y aun así escalar a 20 años de manera satisfactoria.

Ahora revisemos el ejemplo del ETF del S&P 500, tomando su promedio E.A. de ganancias. Puede intuirse que encontrar un negocio que rente más de 4% mensual y sea sostenible en el tiempo es algo muy difícil, pero vale la pena ver qué tanto cambia el panorama con cada uno de estos porcentajes.

Desde 1928, el S&P 500 ha rentado en promedio un $10\%$ anual reinvirtiendo los dividendos, y la inflación promedio del dólar en ese mismo periodo ha sido del $3\%$ ([fuente](https://wealthvieu.com/investing/stocks/average-stock-market-return/)). Ese $10\%$ anual corresponde a un rendimiento mensual de $i = 1.10^{1/12} - 1 \approx 0.797\%$. Si aportamos 100 USD al final de cada mes durante 30 años, es decir, 36,000 USD en total, tendríamos:

$$100 \cdot \frac{(1 + i)^{360} - 1}{i} \approx 206{,}284 \text{ USD}$$

Al descontar la inflación de esos 30 años, el total en dólares de hoy sería:

$$\frac{206{,}284}{1.03^{30}} \approx 84{,}986 \text{ USD}$$

{% include compound_interest.liquid %}
