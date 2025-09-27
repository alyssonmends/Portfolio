import { Container, Content, TextBanner, Text, Image } from "./AboutStyles";
import SectionTitle from "../Ui/SectionTitle";
import BannerImage from "../../assets/images/banner8.png";

function About() {

    return <>
        <Container id="about">
            <Content>
                <TextBanner>
                    <SectionTitle position={"left"} title={"Sobre mim"} />
                    <Text>Sou graduado em Análise e Desenvolvimento de Sistemas e atuo há mais de 5 anos como desenvolvedor full-stack. No dia a dia, trabalho com .NET/C# no backend e React/TypeScript no frontend, além de SQL, AWS e Git.
                        <br />
                        <br />
                        Já passei por todo o ciclo de produto: levantamento com as áreas de negócio, desenvolvimento, testes, deploy e melhorias contínuas. Prezo por código limpo (SOLID, testes), boas práticas de arquitetura e interfaces simples que geram valor real. Gosto de colaborar, aprender e transformar problemas em soluções objetivas.
                        <br />
                        <br />
                        Tenho um bom relacionamento em equipe e estou sempre em busca de desafios que me proporcionem crescimento pessoal e contribuição para o time. Além do meu entusiasmo pela programação, gosto de conhecer novos lugares, aproveitar momentos em família e com amigos.
                    </Text>
                </TextBanner>
                <Image src={BannerImage} alt="banner" width={500} height={500} />
            </Content>
        </Container>
    </>
}

export default About;