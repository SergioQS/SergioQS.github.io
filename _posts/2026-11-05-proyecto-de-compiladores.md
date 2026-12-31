---
layout: post
title: Reproducción del artículo "The Neural Compiler"
date: 2026-11-05 07:31:00-0500
description: Se documenta todo el proceso de trabajo realizado para el proyecto
  de compiladores.
categories: software-projects
tags: Compiladores LenguajesDeProgramación
image: https://images.unsplash.com/photo-1792718291248-f09734a68d6f?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
published: true
related_posts: false
citation: true
---

<div class="embed-responsive embed-responsive-16by9 video-embed">
  <iframe
    class="embed-responsive-item"
    src="https://www.youtube-nocookie.com/embed/o9Mg2nB1ECw"
    title="Reproducción de The Neural Compiler (video)"
    loading="lazy"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
  ></iframe>
</div>

<p class="post-credits">Reproducción hecha con Pablo Bueno. Proyecto final del curso de Compiladores, Universidad Nacional de Colombia, 2026-II.</p>

_The Neural Compiler_ (Luke Sheneman, 2026) propone una idea sencilla: si ya conocemos la forma de una ley física, en vez de pedirle a una red neuronal que la aprenda desde cero a partir de datos, podemos compilarla. La ecuación se escribe como un programa con sintaxis de Scheme, y un compilador la traduce a un módulo de PyTorch exacto y derivable en el que solo se entrenan las constantes desconocidas, como G en la ley de gravitación.

El compilador sigue las fases que vimos en el curso de Compiladores: un parser descendente recursivo construye el árbol de sintaxis abstracta, la forma ANF le da nombre a cada resultado intermedio, una optimización convierte la recursión de cola en ciclos, y al final cada operación se vuelve una instrucción que lee y escribe _slots_, como registros.

Con Pablo Bueno reprodujimos los experimentos del artículo con el código original del autor. Las ideas centrales se sostienen: en el péndulo amortiguado, el modelo compilado es 734 veces más preciso que una red neuronal (el artículo reporta 731). También encontramos diferencias entre el artículo y su código, que documentamos en el reporte técnico.

## Mi aporte: un visualizador de las fases del compilador

El código original no permite ver qué pasa dentro del compilador. Construí un visualizador que dibuja cada fase (el árbol de sintaxis, la forma ANF antes y después de optimizar la recursión de cola, el grafo de cómputo con el valor de cada nodo y las instrucciones finales) en texto, Graphviz, SVG, PNG o PDF. Es determinista: el mismo programa produce siempre exactamente los mismos archivos. Se usa así:

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(* (+ x 1) (- y 2))" -i x=4 -i y=7
```

Los comandos se corren desde la raíz del [repositorio](https://github.com/SergioQS/neural_compiler/tree/reproduccion) (rama `reproduccion`). La salida en texto va a la terminal; con <code class="text-nowrap">-f svg -o archivo.svg</code> se escribe la imagen (SVG, PNG y PDF necesitan Graphviz). Cada imagen se abre en tamaño completo al hacer clic.

<details class="example" open>
<summary>1. El ejemplo del artículo, fase por fase</summary>

Expresión, con x = 4, y = 7:

```scheme
(* (+ x 1) (- y 2))
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(* (+ x 1) (- y 2))" -i x=4 -i y=7 --output-dir 01_figura2 -f svg
```

<div class="figure-grid">
  <figure class="diagram">
    <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/01_figura2/1_ast.svg' | relative_url }}" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/posts/neural-compiler/01_figura2/1_ast.svg' | relative_url }}" alt="Árbol de sintaxis abstracta de (* (+ x 1) (- y 2))" width="371" height="308" loading="lazy">
    </a>
    <figcaption>Árbol de sintaxis (AST)</figcaption>
  </figure>
  <figure class="diagram">
    <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/01_figura2/2_anf.svg' | relative_url }}" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/posts/neural-compiler/01_figura2/2_anf.svg' | relative_url }}" alt="Forma ANF de (* (+ x 1) (- y 2))" width="543" height="432" loading="lazy">
    </a>
    <figcaption>Forma ANF</figcaption>
  </figure>
  <figure class="diagram">
    <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/01_figura2/3_anf_tco.svg' | relative_url }}" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/posts/neural-compiler/01_figura2/3_anf_tco.svg' | relative_url }}" alt="Forma ANF después de optimizar la recursión de cola" width="543" height="432" loading="lazy">
    </a>
    <figcaption>ANF después de optimizar la recursión de cola</figcaption>
  </figure>
  <figure class="diagram">
    <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/01_figura2/4_graph.svg' | relative_url }}" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/posts/neural-compiler/01_figura2/4_graph.svg' | relative_url }}" alt="Grafo de cómputo evaluado de (* (+ x 1) (- y 2)), con salida 25" width="389" height="357" loading="lazy">
    </a>
    <figcaption>Grafo de cómputo evaluado</figcaption>
  </figure>
</div>

<p class="example-caption">El ejemplo de la Figura 2 del artículo, fase por fase: el árbol, la forma ANF con los temporales <code>__arg0</code> y <code>__arg1</code>, y el grafo evaluado, que da (4 + 1)·(7 − 2) = 25.</p>

Todas las fases en texto:

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(* (+ x 1) (- y 2))" -i x=4 -i y=7
```

```output
AST
*
├── +
│   ├── x
│   └── 1
└── -
    ├── 1: y
    └── 2: 2

ANF
let __arg0
├── value: +
│   ├── x
│   └── 1
└── in: let __arg1
    ├── value: -
    │   ├── 1: y
    │   └── 2: 2
    └── in: *
        ├── __arg0
        └── __arg1

let __arg0 = (+ x 1) in
let __arg1 = (- y 2) in
(* __arg0 __arg1)

ANF after tail-call optimization
let __arg0
├── value: +
│   ├── x
│   └── 1
└── in: let __arg1
    ├── value: -
    │   ├── 1: y
    │   └── 2: 2
    └── in: *
        ├── __arg0
        └── __arg1

let __arg0 = (+ x 1) in
let __arg1 = (- y 2) in
(* __arg0 __arg1)

Compute graph (evaluated)
g0       x                 = 4
g1       y                 = 7
g2       1
g3       + <- g0, g2       __arg0  = 5
g4       2
g5       - <- 1:g1, 2:g4   __arg1  = 5
g6       * <- g3, g5       = 25  (output)

Instructions
; main program (7 slots)
slot[0] = x                    ; = 4
slot[1] = y                    ; = 7
slot[2] = 1
slot[3] = slot[0] + slot[2]    ; __arg0  = 5
slot[4] = 2
slot[5] = slot[1] - slot[4]    ; __arg1  = 5
slot[6] = slot[3] * slot[5]    ; = 25  <- output
```

</details>

<details class="example">
<summary>2. La ley de gravitación de Newton</summary>

Expresión, con G = 6.674, m₁ = 2, m₂ = 3, r = 1.5:

```scheme
(/ (* G (* m1 m2)) (pow r 2))
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(/ (* G (* m1 m2)) (pow r 2))" -i G=6.674 -i m1=2 -i m2=3 -i r=1.5 -s graph
```

```output
Compute graph (evaluated)
g0       G                   = 6.674
g1       m1                  = 2
g2       m2                  = 3
g3       r                   = 1.5
g4       * <- g1, g2         __arg0  = 6
g5       * <- g0, g4         __arg1  = 40.044
g6       2
g7       pow <- 1:g3, 2:g6   __arg2  = 2.25
g8       / <- 1:g5, 2:g7     = 17.7973  (output)
```

<figure class="diagram">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/02_gravitacion_grafo.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/02_gravitacion_grafo.svg' | relative_url }}" alt="Grafo de cómputo evaluado de la ley de gravitación, con salida 17,7973" width="484" height="491" loading="lazy">
  </a>
  <figcaption>La ley de gravitación compilada. Cada nodo del grafo muestra su valor; la salida es 17,7973.</figcaption>
</figure>

</details>

<details class="example">
<summary>3. Vectores</summary>

Expresión, con v = [3, 4, 0]:

```scheme
(norm v)
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(norm v)" -i v=[3,4,0] -s graph
```

```output
Compute graph (evaluated)
g0       v            = [3, 4, 0]
g1       norm <- g0   = 5  (output)
```

<figure class="diagram">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/03_norma_vector.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/03_norma_vector.svg' | relative_url }}" alt="Grafo de cómputo de la norma del vector (3, 4, 0), con salida 5" width="289" height="223" loading="lazy">
  </a>
  <figcaption>El lenguaje también tiene operaciones vectoriales: la norma de (3, 4, 0) es 5.</figcaption>
</figure>

</details>

<details class="example">
<summary>4. La recursión de cola se vuelve un ciclo</summary>

El factorial con acumulador:

```scheme
(letrec ((fact (lambda (n acc) (if (= n 0) acc (fact (- n 1) (* acc n)))))) (fact 5 1))
```

<div class="row" markdown="1">
<div class="col-md-6" markdown="1">

<p class="example-label">Antes de la optimización</p>

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(letrec ((fact (lambda (n acc) (if (= n 0) acc (fact (- n 1) (* acc n)))))) (fact 5 1))" -s anf
```

```output
ANF
letrec
├── fact = lambda (n acc)
│   └── body: let __cond2
│       ├── value: =
│       │   ├── n
│       │   └── 0
│       └── in: if
│           ├── test: __cond2
│           ├── then: acc
│           └── else: let __arg0
│               ├── value: -
│               │   ├── 1: n
│               │   └── 2: 1
│               └── in: let __arg1
│                   ├── value: *
│                   │   ├── acc
│                   │   └── n
│                   └── in: call fact
│                       ├── 1: __arg0
│                       └── 2: __arg1
└── body: call fact
    ├── 1: 5
    └── 2: 1

letrec
  fact =
    lambda (n acc)
      let __cond2 = (= n 0) in
      if __cond2
      then
        acc
      else
        let __arg0 = (- n 1) in
        let __arg1 = (* acc n) in
        (fact __arg0 __arg1)
in
  (fact 5 1)
```

</div>
<div class="col-md-6" markdown="1">

<p class="example-label">Después de la optimización</p>

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(letrec ((fact (lambda (n acc) (if (= n 0) acc (fact (- n 1) (* acc n)))))) (fact 5 1))" -s anf_tco
```

```output
ANF after tail-call optimization
loop
├── n = 5
├── acc = 1
└── body: let __cond2
    ├── value: =
    │   ├── n
    │   └── 0
    └── in: if
        ├── test: __cond2
        ├── then: acc
        └── else: let __arg0
            ├── value: -
            │   ├── 1: n
            │   └── 2: 1
            └── in: let __arg1
                ├── value: *
                │   ├── acc
                │   └── n
                └── in: recur
                    ├── 1: __arg0
                    └── 2: __arg1

loop (n = 5, acc = 1)
  let __cond2 = (= n 0) in
  if __cond2
  then
    acc
  else
    let __arg0 = (- n 1) in
    let __arg1 = (* acc n) in
    (recur __arg0 __arg1)
```

</div>
</div>

<figure class="diagram is-wide">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/04_factorial_anf_tco.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/04_factorial_anf_tco.svg' | relative_url }}" alt="Forma ANF del factorial después de la optimización: un loop con recur" width="900" height="764" loading="lazy">
  </a>
  <figcaption>Antes de la optimización, <code>fact</code> se llama a sí misma; después, la llamada de cola se convierte en un <code>loop</code> con <code>recur</code>, que usa memoria constante en lugar de un nivel de pila por llamada.</figcaption>
</figure>

</details>

<details class="example">
<summary>5. El <code>if</code> evalúa las dos ramas</summary>

Expresión, con x = 0:

```scheme
(if (= x 0) 7 (/ 1 x))
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(if (= x 0) 7 (/ 1 x))" -i x=0 -s graph
```

```output
Compute graph (evaluated)
g0       x                                 = 0
g1       0
g2       = <- g0, g1                       __cond0  = 1
g3       7
g4       1
g5       / <- 1:g4, 2:g0                   = inf
g6       if <- test:g2, then:g3, else:g5   = nan  (output)
```

<figure class="diagram">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/05_if_nan.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/05_if_nan.svg' | relative_url }}" alt="Grafo de cómputo del if con x = 0, con salida NaN" width="301" height="371" loading="lazy">
  </a>
  <figcaption>Para ser derivable, el <code>if</code> compilado calcula las dos ramas y las mezcla. Con x = 0 la rama <code>else</code> es 1/0 = ∞, y 0·∞ da NaN: el resultado es NaN en vez de 7. Es una de las diferencias entre el artículo y el código que documentamos.</figcaption>
</figure>

</details>

<details class="example">
<summary>6 y 7. Hallazgo: desbordamiento en float32, y la misma ley reordenada</summary>

La ley de gravitación con los valores reales de la Tierra y la Luna: G = 6.674e-11, m₁ = 5.97e24 kg, m₂ = 7.35e22 kg, r = 3.84e8 m.

<div class="row" markdown="1">
<div class="col-md-6" markdown="1">

<p class="example-label">6. Tal como se escribe</p>

```scheme
(/ (* G (* m1 m2)) (pow r 2))
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(/ (* G (* m1 m2)) (pow r 2))" -i G=6.674e-11 -i m1=5.97e24 -i m2=7.35e22 -i r=3.84e8 -s graph
```

```output
Compute graph (evaluated)
g0       G                   = 6.674e-11
g1       m1                  = 5.97e+24
g2       m2                  = 7.35e+22
g3       r                   = 3.84e+08
g4       * <- g1, g2         __arg0  = inf
g5       * <- g0, g4         __arg1  = inf
g6       2
g7       pow <- 1:g3, 2:g6   __arg2  = 1.47456e+17
g8       / <- 1:g5, 2:g7     = inf  (output)
```

<figure class="diagram is-wide">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/06_float32_tierra_luna.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/06_float32_tierra_luna.svg' | relative_url }}" alt="Grafo de cómputo con los valores de la Tierra y la Luna: el producto de las masas se vuelve infinito" width="629" height="491" loading="lazy">
  </a>
  <figcaption>Con valores reales, el producto de las masas (≈ 4,4·10⁴⁷) supera el máximo de float32 (≈ 3,4·10³⁸) y se vuelve infinito, aunque la fuerza real (≈ 2·10²⁰ N) sí cabe. El visualizador muestra exactamente en qué nodo aparece el infinito. El artículo no menciona esta limitación.</figcaption>
</figure>

</div>
<div class="col-md-6" markdown="1">

<p class="example-label">7. La misma ley, reordenada</p>

```scheme
(* G (* (/ m1 r) (/ m2 r)))
```

```bash
PYTHONPATH=. python -m neural_compiler.visualize "(* G (* (/ m1 r) (/ m2 r)))" -i G=6.674e-11 -i m1=5.97e24 -i m2=7.35e22 -i r=3.84e8 -s graph
```

```output
Compute graph (evaluated)
g0       G                 = 6.674e-11
g1       m1                = 5.97e+24
g2       m2                = 7.35e+22
g3       r                 = 3.84e+08
g4       / <- 1:g1, 2:g3   __arg0  = 1.55469e+16
g5       / <- 1:g2, 2:g3   __arg1  = 1.91406e+14
g6       * <- g4, g5       __arg2  = 2.97577e+30
g7       * <- g0, g6       = 1.98603e+20  (output)
```

<figure class="diagram is-wide">
  <a class="diagram-frame" href="{{ '/assets/img/posts/neural-compiler/07_float32_reordenada.svg' | relative_url }}" target="_blank" rel="noopener">
    <img src="{{ '/assets/img/posts/neural-compiler/07_float32_reordenada.svg' | relative_url }}" alt="Grafo de cómputo de la ley reordenada: ningún valor intermedio se desborda" width="643" height="477" loading="lazy">
  </a>
  <figcaption>Escrita en otro orden, ningún valor intermedio se desborda y el resultado es 1,986·10²⁰ N.</figcaption>
</figure>

</div>
</div>

</details>

## Reporte técnico

El reporte técnico describe el compilador, cómo reprodujimos cada experimento (archivo, configuración y comando), los resultados frente al artículo, las diferencias que encontramos y el diseño del visualizador.

{% include pdf.liquid path="assets/pdf/neural-compiler-reporte-tecnico.pdf" buttons=true %}

## Enlaces

<div class="notebook-actions post-links">
  <a class="notebook-btn" href="https://github.com/SergioQS/neural_compiler/tree/reproduccion" target="_blank" rel="noopener noreferrer">
    <i class="fa-brands fa-github" aria-hidden="true"></i> Nuestro repositorio (rama reproduccion)
  </a>
  <a class="notebook-btn" href="https://github.com/sheneman/neural_compiler" target="_blank" rel="noopener noreferrer">
    <i class="fa-brands fa-github" aria-hidden="true"></i> Código original del autor
  </a>
  <a class="notebook-btn" href="https://arxiv.org/abs/2605.22498" target="_blank" rel="noopener noreferrer">
    <i class="fa-solid fa-file-lines" aria-hidden="true"></i> Artículo en arXiv
  </a>
  <a class="notebook-btn" href="https://www.youtube.com/watch?v=o9Mg2nB1ECw" target="_blank" rel="noopener noreferrer">
    <i class="fa-brands fa-youtube" aria-hidden="true"></i> Video
  </a>
</div>

<p class="ai-note">Se usó Claude Opus 5.5, en esfuerzo medio, para escribir el código Python del visualizador (<code>neural_compiler/visualize.py</code>). Lo importante en el proyecto fue ver y entender las fases del compilador, entender los aportes del artículo, así como verificar los resultados obtenidos en el artículo con su respectiva reproducción. Para el video se usó Manim, una librería de Python que permite generar escenas con código. Manim es muy buena para visualizar conceptos matemáticos. Claude también ayudó a crear y corregir las escenas del video en Python.</p>
