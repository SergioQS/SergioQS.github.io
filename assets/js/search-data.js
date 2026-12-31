// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "Long-form research of my own: articles published in peer-reviewed journals, posters and computational essays in the Wolfram Community.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-miscellaneous",
          title: "Miscellaneous",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/misc/";
          },
        },{id: "nav-bio",
          title: "Bio",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/bio/";
          },
        },{id: "post-aprendizajes-de-finanzas-personales-e-inversión",
        
          title: "Aprendizajes de finanzas personales e inversión",
        
        description: "En este proyecto documento los aprendizajes que me deja invertir en la bolsa y conceptos clave que identifico en el camino o quisiera documentar.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/aprendizajes-de-finanzas-personales-e-inversion/";
          
        },
      },{id: "post-reproducción-del-artículo-quot-the-neural-compiler-quot",
        
          title: "Reproducción del artículo &quot;The Neural Compiler&quot;",
        
        description: "Se documenta todo el proceso de trabajo realizado para el proyecto de compiladores.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/proyecto-de-compiladores/";
          
        },
      },{id: "post-poster-compositional-paths-on-hypergraphs",
        
          title: "Poster: Compositional Paths on Hypergraphs",
        
        description: "Formalizing compositions of n-ary relations to generate algebras from hypergraphs, recovering classical path algebras and producing new associative and non-associative structures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/CompositionalPaths/";
          
        },
      },{id: "post-modelos-de-difusión-ddpm",
        
          title: "Modelos de difusión DDPM",
        
        description: "Modelo de difusión para eliminación de ruido en dos distribuciones Gaussianas 2-dimensionales implementado en Julia.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ModelosDifusion/";
          
        },
      },{id: "post-algoritmo-qr-trasladado",
        
          title: "Algoritmo QR Trasladado",
        
        description: "Implementación y análisis del algoritmo de factorización QR Trasladado en Julia.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/QRtrasladado/";
          
        },
      },{id: "post-el-analysis-situs-y-la-caracterización-de-esferas",
        
          title: "El Analysis Situs y la caracterización de esferas",
        
        description: "Se explora desde la filosofía de las matemáticas el papel de la caracterización de esferas como una fuente de preguntas fundamentales sobre el espacio y se hace un primer acercamiento a la homología y la homotopía en topología algebraica.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/AnalisisSitus/";
          
        },
      },{id: "post-lautman-desanti-y-chatelet",
        
          title: "Lautman Desanti y Chatelet",
        
        description: "Quinta bitácora de epistemología e historia de las matemáticas sobre Lautman, Desanti y Châtelet, con el PDF de la entrega embebido.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Lautman-Desanti-Chatelet/";
          
        },
      },{id: "post-poincaré-y-grothendieck",
        
          title: "Poincaré y Grothendieck",
        
        description: "Cuarta bitácora de epistemología e historia de las matemáticas sobre Poincaré y Grothendieck, con el PDF de la entrega embebido.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Poincare-Grothendieck/";
          
        },
      },{id: "post-categorías-y-el-lema-de-yoneda",
        
          title: "Categorías y el lema de Yoneda",
        
        description: "Tercera bitácora de epistemología e historia de las matemáticas sobre categorías y el lema de Yoneda, con el PDF de la entrega embebido.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Categorias-LemaYoneda/";
          
        },
      },{id: "post-russell-wittgenstein-y-quine",
        
          title: "Russell Wittgenstein y Quine",
        
        description: "Tercera bitácora de epistemología e historia de las matemáticas sobre Russell, Wittgenstein y Quine, con el PDF de la entrega embebido.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Russel-Wittgenstein-Quine/";
          
        },
      },{id: "post-russel-y-shaw",
        
          title: "Russel y Shaw",
        
        description: "Tercera bitácora de epistemología e historia de las matemáticas sobre Russell y Shaw, con el PDF de la entrega embebido.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/ElQuehacerMatem%C3%A1tico/";
          
        },
      },{id: "post-teoría-de-conjuntos-y-el-uno-múltiple",
        
          title: "Teoría de conjuntos y el uno-múltiple",
        
        description: "Se explora conceptos como los conjuntos derivados, conjuntos perfectos, multiplicidades inconsistentes y ordinales.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Uno-Multiple/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%65%72%67%69%6F%71%75%69%72%6F%67%61%73%61%6E%64%6F%76%61%6C@%77%6F%6C%66%72%61%6D%69%6E%73%74%69%74%75%74%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/sergio-quiroga-sandoval", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Rd5YvZ4AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
