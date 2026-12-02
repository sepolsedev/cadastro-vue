<template>
  <div class="row justify-content-center">
    <div class="col-12 col-md-10 col-lg-8 col-xl-7">
      <div class="card card-app border-0 shadow">
        <!-- Cabeçalho do card -->
        <div class="card-header bg-success text-white text-center py-4 border-0">
          <div class="icone-topo mx-auto mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"/>
            </svg>
          </div>
          <h1 class="h4 mb-1">Usuários Cadastrados</h1>
          <p class="mb-0 small opacity-75">
            {{ usuarios.length }} {{ usuarios.length === 1 ? 'pessoa cadastrada' : 'pessoas cadastradas' }}
          </p>
        </div>

        <div class="card-body p-4">
          <!-- Mensagens -->
          <div v-if="mensagem" class="alert alert-success">✔ {{ mensagem }}</div>

          <!-- Lista vazia -->
          <div v-if="usuarios.length === 0" class="text-center text-muted py-4">
            <p class="mb-3">Nenhum usuário cadastrado ainda.</p>
            <RouterLink to="/" class="btn btn-success">Cadastrar agora</RouterLink>
          </div>

          <template v-else>
            <!-- Busca + botão de novo cadastro -->
            <div class="d-flex flex-column flex-sm-row gap-2 mb-3">
              <div class="input-group">
                <span class="input-group-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                  </svg>
                </span>
                <input v-model="busca" type="text" class="form-control" placeholder="Buscar por nome, e-mail ou telefone" />
              </div>
              <RouterLink to="/" class="btn btn-success text-nowrap">+ Novo cadastro</RouterLink>
            </div>

            <!-- Busca sem resultado -->
            <p v-if="usuariosFiltrados.length === 0" class="text-center text-muted py-3 mb-0">
              Nenhum resultado para "{{ busca }}".
            </p>

            <div v-else class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-success">
                  <tr>
                    <th>Nome</th>
                    <th>Telefone</th>
                    <th class="text-end">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="usuario in usuariosFiltrados" :key="usuario.id">
                    <td>
                      <div class="d-flex align-items-center gap-3">
                        <div class="avatar">{{ iniciais(usuario.nome) }}</div>
                        <div>
                          <div class="fw-semibold">{{ usuario.nome }}</div>
                          <div class="small text-muted">{{ usuario.email }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="text-nowrap">{{ usuario.telefone }}</td>
                    <td class="text-end text-nowrap">
                      <RouterLink :to="`/editar/${usuario.id}`" class="btn btn-outline-success btn-sm me-1">
                        Editar
                      </RouterLink>
                      <button class="btn btn-outline-danger btn-sm" @click="pedirConfirmacao(usuario)">
                        Excluir
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>

  <!-- Janela de confirmação -->
  <div v-if="usuarioParaExcluir">
    <div class="modal d-block" tabindex="-1" @click.self="cancelar">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">Confirmar exclusão</h5>
            <button type="button" class="btn-close btn-close-white" @click="cancelar"></button>
          </div>
          <div class="modal-body">
            <p class="mb-1">Deseja realmente excluir?</p>
            <p class="mb-0 text-muted small">{{ usuarioParaExcluir.nome }}</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="cancelar">Cancelar</button>
            <button type="button" class="btn btn-danger" @click="confirmarExclusao">Sim, excluir</button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop show"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const usuarios = ref([])
const busca = ref('')
const usuarioParaExcluir = ref(null)
const mensagem = ref('')

onMounted(() => {
  usuarios.value = JSON.parse(localStorage.getItem('usuarios')) || []

  // Mensagem vinda da tela de edição
  if (route.query.msg === 'atualizado') {
    mostrarMensagem('Cadastro atualizado com sucesso!')
    router.replace('/usuarios')
  }
})

// Filtra pela busca e ordena por nome (A-Z)
const usuariosFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  // Só os números digitados, para achar o telefone com ou sem máscara
  const numeros = termo.replace(/\D/g, '')

  return usuarios.value
    .filter((u) => {
      const telefoneNumeros = (u.telefone || '').replace(/\D/g, '')
      return (
        u.nome.toLowerCase().includes(termo) ||
        u.email.toLowerCase().includes(termo) ||
        (numeros !== '' && telefoneNumeros.includes(numeros))
      )
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
})

// "Ednaldo da Silva Lopes" -> "EL"
function iniciais(nome) {
  const partes = nome.trim().split(/\s+/)
  const primeira = partes[0][0]
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

function mostrarMensagem(texto) {
  mensagem.value = texto
  setTimeout(() => (mensagem.value = ''), 4000)
}

function pedirConfirmacao(usuario) {
  usuarioParaExcluir.value = usuario
}

function cancelar() {
  usuarioParaExcluir.value = null
}

function confirmarExclusao() {
  const id = usuarioParaExcluir.value.id
  usuarios.value = usuarios.value.filter((u) => u.id !== id)
  localStorage.setItem('usuarios', JSON.stringify(usuarios.value))

  usuarioParaExcluir.value = null
  mostrarMensagem('Cadastro excluído com sucesso!')
}
</script>

<style scoped>
.avatar {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #d1e7dd;
  color: #146c43;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.input-group-text {
  background: #f1f8f4;
  color: #198754;
}
</style>