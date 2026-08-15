import streamlit as st

from banco import criar_tabela, cadastrar_aluno
#conecta banco com streamlit

def mostrar_interface(cadastrar):
    st.title("Cadastro de Alunos")
    st.write("Preencha os dados abaixo:")
    
    