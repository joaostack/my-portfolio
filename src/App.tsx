import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { posts, getPostBySlug, type Post } from "./lib/posts";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Boxes,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Network,
  Radar,
  SquareTerminal,
  Sun,
  FileCode2,
} from "lucide-react";
import "@fontsource-variable/dm-sans/index.css";

const projects = [
  {
    Icon: Mail,
    name: "InstaMailChecker",
    kind: "OSINT · C#",
    description:
      "Ferramenta que verifica se um e-mail está cadastrado no Instagram.",
    url: "https://github.com/joaostack/InstaMailChecker",
  },
  {
    Icon: FileCode2,
    name: "DllProccessLoader",
    kind: "SEGURANÇA · C#",
    description:
      "Injetor de DLL em processos, criado para estudos de segurança cibernética.",
    url: "https://github.com/joaostack/DllProccessLoader",
  },
  {
    Icon: Network,
    name: "ArpPoison",
    kind: "REDES · C#",
    description:
      "Ferramenta de envenenamento ARP para aprender redes na prática.",
    url: "https://github.com/joaostack/ArpPoison",
  },
  {
    Icon: Radar,
    name: "SynPortScan",
    kind: "REDES · C#",
    description: "Scanner de portas baseado em SYN half-scan.",
    url: "https://github.com/joaostack/SynPortScan",
  },
  {
    Icon: Download,
    name: "FileDownloader",
    kind: "CLI · C#",
    description: "Downloader simples com interface de terminal.",
    url: "https://github.com/joaostack/FileDownloader",
  },
  {
    Icon: Boxes,
    name: "OrchestraDev",
    kind: "BACKEND · C#",
    description:
      "API para orquestração de containers Docker com Clean Architecture.",
    url: "https://github.com/joaostack/OrchestraDev",
  },
];

const github = "https://github.com/joaostack";
const email = "joaohcontato@proton.me";

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark",
  );
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#111421" : "#faf9f5");
  }, [dark]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <Link to="/" className="brand">
            <img src="/icon.svg" alt="" width="36" height="36" />
            joaostack
          </Link>
          <nav aria-label="Principal">
            <Link to="/#projetos">Projetos</Link>
            <Link to="/#escrita">Artigos</Link>
            <Link to="/#sobre">Sobre</Link>
            <Link to="/#contato">Contato</Link>
          </nav>
          <button
            className="circle"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/:slug" element={<Article />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer id="contato" className="wrap">
        <h2>Vamos conversar?</h2>
        <a className="external" href={"mailto:" + email}>
          {email} <ArrowUpRight />
        </a>
        <div className="credits">
          © {new Date().getFullYear()} João Henryque Mello Falcão
          <Link to={pathname} aria-label="Voltar ao topo">
            <ArrowUp />
          </Link>
        </div>
      </footer>
    </>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="location">
            <MapPin size={17} /> Pelotas, RS · Brasil
          </div>
          <h1>
            João Henryque
            <br />
            Mello Falcão<span>.</span>
          </h1>
          <p>
            Estudo Ciência da Computação por conta própria. Crio projetos em diversas linguagens
            e também as vezes escrevo sobre sistemas, redes e segurança.
          </p>
          <div className="actions">
            <a className="button" href="#projetos">
              Ver projetos <ArrowDown />
            </a>
            <a className="circle" href={github} aria-label="GitHub">
              <Github />
            </a>
            <a
              className="circle"
              href="https://www.linkedin.com/in/joaostack/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a
              className="circle"
              href={"mailto:" + email}
              aria-label="Enviar e-mail"
            >
              <Mail />
            </a>
          </div>
        </div>
        <img
          src="/computer.webp"
          alt="Computador retrô com um sorriso de pixels"
          width="1050"
          height="840"
        />
      </section>
      <section id="projetos">
        <div className="heading">
          <h2>Projetos</h2>
          <a className="external" href={github + "?tab=repositories"}>
            Ver todos no GitHub <ArrowUpRight />
          </a>
        </div>
        <div className="grid">
          {projects.map(({ name, Icon, kind, description, url }) => (
            <a
              className="card"
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <Icon size={30} />
                <ArrowUpRight />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
              <small>{kind}</small>
            </a>
          ))}
        </div>
      </section>
      <section id="escrita">
        <h2>Artigos</h2>
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </section>
      <section id="sobre">
        <h2>Sobre mim</h2>
        <div>
          <p>
            Comecei a programar e a explorar segurança digital por volta dos 12
            anos. Hoje, em Pelotas, divido meu tempo de estudo entre Linux,
            redes e desenvolvimento back-end.
          </p>
          <p>
            Gosto de descobrir o que acontece por trás das ferramentas que uso.
            Por isso participo de desafios de segurança (CTFs), construo meus
            próprios programas e registro aqui o que aprendo.
          </p>
        </div>
      </section>
    </>
  );
}

function PostRow({ post }: { post: Post }) {
  return (
    <Link className="post" to={"/posts/" + post.slug}>
      <div>
        {post.date && <small>{post.date}</small>}
        <h3>{post.title}</h3>
        {post.subtitle && <p>{post.subtitle}</p>}
      </div>
      <ArrowUpRight />
    </Link>
  );
}
function Article() {
  const { slug = "" } = useParams();
  const location = useLocation();
  const post = getPostBySlug(slug);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  if (!post) return <NotFound />;
  return (
    <article className="article wrap">
      <Link to="/#escrita" className="article-back">
        <ArrowLeft /> Todos os artigos
      </Link>
      <header className="article-header">
        <span className="post-category">{post.date || "Artigo"}</span>
        <h1>{post.title}</h1>
        <p>{post.description || post.subtitle}</p>
      </header>
      <div className="markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link className="external" to="/">
        Voltar ao início <SquareTerminal />
      </Link>
    </section>
  );
}
export default App;
