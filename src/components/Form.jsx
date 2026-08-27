import { useState } from "react";
import Button from "./Button";
import "./Form.css";

function Form() {
    const [nome, setNome] = useState("");
    const [sobrenome, setSobrenome] = useState("");
    const [email, setEmail] = useState("");
    const [idade, setIdade] = useState("");
    const [telefone, setTelefone] = useState("");
    const [pais, setPais] = useState("Brasil");
    const [bio, setBio] = useState("");
    const [funcao, setFuncao] = useState("Usuário");
    const [senha, setSenha] = useState("");
    const [termos, setTermos] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
    }

    function limparDados() {
        setNome("");
        setSobrenome("");
        setEmail("");
        setIdade("");
        setTelefone("");
        setPais("Brasil");
        setBio("");
        setFuncao("Usuário");
        setSenha("");
        setTermos(false);
    }

    return (
        <div className="pagina">
            <form className="formulario" onSubmit={handleSubmit}>

                <h1>Cadastro de Usuário</h1>

                <div className="campo">
                    <label>Nome</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>

                <div className="campo">
                    <label>Sobrenome</label>
                    <input
                        type="text"
                        value={sobrenome}
                        onChange={(e) => setSobrenome(e.target.value)}
                    />
                </div>

                <div className="campo">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="campo">
                    <label>Idade</label>
                    <input
                        type="number"
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                    />
                </div>

                <div className="campo">
                    <label>Telefone</label>
                    <input
                        type="tel"
                        placeholder="(00) 00000-0000"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                    />
                </div>

                <div className="campo">
                    <label>País</label>
                    <select
                        value={pais}
                        onChange={(e) => setPais(e.target.value)}
                    >
                        <option>Brasil</option>
                        <option>Argentina</option>
                        <option>Portugal</option>
                        <option>Estados Unidos</option>
                    </select>
                </div>

                <div className="campo">
                    <label>Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                    ></textarea>
                </div>

                <div className="campo">
                    <label>Função no sistema</label>
                    <select
                        value={funcao}
                        onChange={(e) => setFuncao(e.target.value)}
                    >
                        <option>Usuário</option>
                        <option>Administrador</option>
                        <option>Editor</option>
                    </select>
                </div>

                <div className="campo">
                    <label>Senha</label>
                    <input
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    />
                </div>

                <div className="termos">
                    <input
                        type="checkbox"
                        checked={termos}
                        onChange={(e) => setTermos(e.target.checked)}
                    />

                    <label>Aceito os termos</label>
                </div>

                <div className="botoes">
                    <Button type="submit" disabled={!termos}>
                        Enviar Cadastro
                    </Button>

                    <Button type="button" onClick={limparDados}>
                        Limpar Dados
                    </Button>
                </div>

            </form>
        </div>
    );
}

export default Form;