---
layout: page
permalink: /misc/
title: Miscellaneous
title_es: Miscelánea
nav: true
nav_order: 5
---

<!-- The background of the home page: what it is and how it was made -->
<section class="page-section" id="fondo">
  <div class="l-es" lang="es">
    <h2>Las matemáticas detrás del fondo</h2>
    <p>
      El fractal del fondo de la página de inicio lo computé yo. Sale de una regla muy simple sobre los números enteros:
    </p>
    <ol>
      <li>Escribe cada entero 0, 1, 2, 3, … en binario y suma sus dígitos.</li>
      <li>Quédate con la paridad de esa suma: 0 si es par, 1 si es impar. Así aparece la sucesión de Thue–Morse: 0, 1, 1, 0, 1, 0, 0, 1, …</li>
      <li>Lee esa lista como instrucciones para una «tortuga» que dibuja en el plano: con un 0 avanza un paso; con un 1 gira 60° sin moverse.</li>
    </ol>
    <p>
      Con pocos pasos el dibujo no parece gran cosa, pero a medida que la tortuga avanza, el camino se va pareciendo al copo de nieve de Koch.
      J. Ma y J. Holdener demostraron que estas curvas convergen al copo de Koch
      (<a href="https://doi.org/10.1142/s0218348x05002908">«When Thue-Morse meets Koch», <em>Fractals</em>, 2005</a>).
    </p>
    <p>
      La construcción completa, con el código y lo que pasa con otros ángulos y variaciones, está en mi publicación de Wolfram Community
      <a href="https://community.wolfram.com/groups/-/m/t/3639196">«From integers to art: fractal geometry of digit-sum parities»</a>.
    </p>
  </div>
  <div class="l-en" lang="en">
    <h2>The mathematics behind the background</h2>
    <p>
      I computed the fractal in the background of the home page myself. It comes from a very simple rule about whole numbers:
    </p>
    <ol>
      <li>Write each whole number 0, 1, 2, 3, … in binary and add up its digits.</li>
      <li>Keep the parity of that sum: 0 if it is even, 1 if it is odd. This gives the Thue–Morse sequence: 0, 1, 1, 0, 1, 0, 0, 1, …</li>
      <li>Read that list as instructions for a “turtle” drawing on the plane: on a 0 it moves one step forward; on a 1 it turns 60° without moving.</li>
    </ol>
    <p>
      After a few steps the drawing does not look like much, but as the turtle goes on, the path looks more and more like the Koch snowflake.
      J. Ma and J. Holdener proved that these curves converge to the Koch snowflake
      (<a href="https://doi.org/10.1142/s0218348x05002908">“When Thue-Morse meets Koch”, <em>Fractals</em>, 2005</a>).
    </p>
    <p>
      The full construction, with the code and what happens with other angles and variations, is in my Wolfram Community post
      <a href="https://community.wolfram.com/groups/-/m/t/3639196">“From integers to art: fractal geometry of digit-sum parities”</a>.
    </p>
  </div>
</section>

<hr>

<!-- Books (this section used to be at the end of the Philosophy page) -->
<section class="page-section" id="libros">
  <h2>{% include t.liquid k="books" %}</h2>
  <blockquote class="l-es" lang="es">
    A través de los milenios, un autor te habla con claridad y en silencio dentro de tu cabeza, directamente a ti. La escritura es quizá el mayor de los inventos humanos: une a personas que nunca se conocieron, ciudadanos de épocas lejanas. Los libros rompen las cadenas del tiempo. Un libro es la prueba de que los seres humanos son capaces de hacer magia.
    <footer class="blockquote-footer">Carl Sagan, Cosmos, capítulo 11: La persistencia de la memoria (1980)</footer>
  </blockquote>
  <blockquote class="l-en" lang="en">
    Across the millennia, an author is speaking clearly and silently inside your head, directly to you. Writing is perhaps the greatest of human inventions, binding together people who never knew each other, citizens of distant epochs. Books break the shackles of time. A book is proof that humans are capable of working magic.
    <footer class="blockquote-footer">Carl Sagan, Cosmos, Part 11: The Persistence of Memory (1980)</footer>
  </blockquote>

  <h3>{% include t.liquid k="currently_reading" %}</h3>
  <ul>
    <li><em>Actos humanos</em> — Han Kang</li>
  </ul>

  <h3>{% include t.liquid k="recently_read" %}</h3>
  <ul>
    <li><em>Sobre dios</em> — Byung-Chul Han</li>
    <li><em>A Brief History of Time</em> — Stephen Hawking</li>
    <li><em>Confieso que he vivido: memorias</em> — Pablo Neruda</li>
    <li><em>Tao Te Ching</em> — Lao Tse</li>
    <li><em>Ficciones</em> — Jorge Luis Borges</li>
  </ul>

  <h3>{% include t.liquid k="to_read" %}</h3>
  <ul>
    <li><em>Simone Weil</em></li>
  </ul>
</section>
