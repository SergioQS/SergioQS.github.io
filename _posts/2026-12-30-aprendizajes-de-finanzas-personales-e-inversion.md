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

Empecemos con el cálculo de componer a 20 y 30 años para los intereses de la tabla anterior. Puede intuirse que encontrar un negocio que rente más de 4% mensual y sea sostenible en el tiempo es algo muy difícil, pero vale la pena ver qué tanto cambia el panorama con cada uno de estos porcentajes.

Primero una tabla y luego un visualizador interactivo a 30 años.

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

{% include compound_interest.liquid %}
