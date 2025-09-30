import { Container, Content, Flex } from "./WorkStyles";
import SectionTitle from "../Ui/SectionTitle";
import WorkBlock from "./components/WorkBlock";
import Project1Image from "../../assets/images/projetos/agTur.png";
import Project2Image from "../../assets/images/projetos/allService.png";
import Project3Image from "../../assets/images/projetos/casaPet.png";
import Project4Image from "../../assets/images/projetos/cleanSkin.png";
import Project5Image from "../../assets/images/projetos/consultEmp.png";
import Project6Image from "../../assets/images/projetos/nutricaoEsportiva.png";
import Project7Image from "../../assets/images/projetos/trainingSport.png";
import Project8Image from "../../assets/images/projetos/robotron.png";
import Project9Image from "../../assets/images/projetos/mixer.png";
import Project10Image from "../../assets/images/projetos/filmeApi.png";
import Project11Image from "../../assets/images/projetos/gerenciadorEstacionamento.png";
import Project12Image from "../../assets/images/projetos/portfolio.png";
import Project13Image from "../../assets/images/projetos/SistemasPedidos.png";
import Project14Image from "../../assets/images/projetos/sortemaisbrasil.png";

function Work() {
  const works = [
    {
      title: "Agência Tur",
      backgroundImage: Project1Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/AgenciaTur",
    },
    {
      title: "All Service",
      backgroundImage: Project2Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/AllService",
    },
    {
      title: "Casa Pet",
      backgroundImage: Project3Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/CasaPet",
    },
    {
      title: "Clean Skin",
      backgroundImage: Project4Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/CleanSkin",
    },
    {
      title: "Consult Emp",
      backgroundImage: Project5Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/ConsultEmp",
    },
    {
      title: "Nutricao Esportiva",
      backgroundImage: Project6Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/NutricaoEsportiva",
    },
    {
      title: "Training Sport",
      backgroundImage: Project7Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://alysson.dev.br/projetos/TrainingSport",
    },
    {
      title: "Robotron 2000",
      backgroundImage: Project8Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Aplicação web interativa que simula a montagem e personalização de um robô. Permite ao usuário alterar cores e componentes do robô, visualizando as mudanças em tempo real. Utiliza manipulação dinâmica do DOM para atualizar imagens e estatísticas conforme as escolhas do usuário.",
      gitUrl: "https://alysson.dev.br/projetos/Robotron",
    },
    {
      title: "Mini Mixer",
      backgroundImage: Project9Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Mini mixer de sons interativo, que permite ao usuário tocar diferentes samples de bateria com delay controlado para evitar sobreposição. Utiliza arquivos de áudio pré-carregados e apresenta interface responsiva com teclas interativas, garantindo uma experiência intuitiva e dinâmica.",
      gitUrl: "https://alysson.dev.br/projetos/miniMixer",
    },
    {
      title: "Filme Api",
      backgroundImage: Project10Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/csharp/csharp-original.svg",
          name: "C#",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/dotnetcore/dotnetcore-original.svg",
          name: ".NET",
        }
      ],
      description: "API REST para gerenciamento de catálogo de filmes, desenvolvida em ASP.NET Core com arquitetura em camadas e princípios SOLID. Utiliza Entity Framework Core para persistência, autenticação via JWT, documentação com Swagger/OpenAPI e testes unitários com xUnit. Funcionalmente, oferece CRUD completo de filmes, categorização por gêneros, avaliações e reviews. O projeto atua como backend robusto para sistemas de catálogo, garantindo organização, segurança e escalabilidade.",
      gitUrl: "https://github.com/alyssonmends/FilmeApi",
    },
    {
      title: "Gerenciador de Estacionamento",
      backgroundImage: Project11Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/csharp/csharp-original.svg",
          name: "C#",
        }
      ],
      description: "Sistema de gerenciamento de estacionamento desenvolvido em C# com .NET Framework, seguindo arquitetura MVC e interface em console. Utiliza arquivos de texto para persistência de dados e conta com um projeto separado de testes automatizados em MSTest v2, cobrindo regras de negócio, cálculos de tarifas, persistência e simulações de ocupação. Funcionalmente, permite controlar entrada e saída de veículos, monitorar vagas disponíveis, calcular tarifas automaticamente, registrar histórico de permanência e gerar retorno de ocupação e faturamento. O projeto oferece uma solução completa e confiável, validada por testes unitários para garantir precisão e estabilidade nas operações.",
      gitUrl: "https://github.com/alyssonmends/GerenciadorEstacionamento",
    },
    {
      title: "Portfolio",
      backgroundImage: Project12Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/react/react-original.svg",
          name: "React",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/typescript/typescript-original.svg",
          name: "TypeScript",
        }
      ],
      description: "Portfólio pessoal desenvolvido em React.js, com arquitetura de componentes modernos e estilização responsiva em Tailwind CSS. Conta com navegação via React Router, animações fluidas com Framer Motion e suporte a implantação estática. O projeto oferece uma experiência interativa e dinâmica, priorizando performance, usabilidade e boas práticas de código limpo com componentes reutilizáveis.",
      gitUrl: "https://alysson.dev.br",
    },
    {
      title: "Sistema de Pedidos",
      backgroundImage: Project13Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/react/react-original.svg",
          name: "React",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/typescript/typescript-original.svg",
          name: "TypeScript",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/csharp/csharp-original.svg",
          name: "C#",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/dotnetcore/dotnetcore-original.svg",
          name: ".NET",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/refs/heads/master/icons/mysql/mysql-original-wordmark.svg",
          name: "SQL",
        }
      ],
      description: "Sistema web completo para gerenciamento de pedidos, clientes e produtos, desenvolvido com C# .NET 7, arquitetura em camadas e Clean Architecture, aplicando CQRS/MediatR e Entity Framework Core em um banco de dados relacional, exposto via APIs REST. No frontend, utiliza React.js com TypeScript, Material-UI, Redux para gerenciamento de estado, Axios para requisições HTTP, Styled-components para estilização e testes com Jest e React Testing Library. Funcionalmente, abrange cadastro e manutenção de clientes, controle de produtos, geração e acompanhamento de pedidos, relatórios básicos de vendas e histórico de transações, oferecendo um fluxo completo desde o cadastro até a finalização.",
      gitUrl: "https://alysson.dev.br/projetos/SistemaPedidos/",
    },
    {
      title: "Lotérica",
      backgroundImage: Project14Image,
      techs: [
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/html5/html5-original.svg",
          name: "HTML5",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/css3/css3-original.svg",
          name: "CSS3",
        },
        {
          image:
            "https://raw.githubusercontent.com/devicons/devicon/1119b9f84c0290e0f0b38982099a2bd027a48bf1/icons/javascript/javascript-original.svg",
          name: "JS",
        }
      ],
      description: "Projeto de site institucional moderno, aplicando boas práticas de HTML, CSS e JavaScript. O layout é totalmente responsivo, construído com Flexbox, garantindo adaptação fluida a diferentes dispositivos e tamanhos de tela.",
      gitUrl: "https://sortemaisbrasil.com.br/",
    },
  ];

  return (
    <>
      <Container id="work">
        <Content>
          <SectionTitle position={"center"} title={"Projetos"} />
          <Flex>
            {works.map((work, index) => {
              return (
                <WorkBlock
                      key={index}
                      title={work.title}
                      urlImg={work.backgroundImage}
                      techs={work.techs}
                      description={work.description || ""} gitUrl={work.gitUrl || ""} />
              );
            })}
          </Flex>
        </Content>
      </Container>
    </>
  );
}

export default Work;
