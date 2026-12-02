<template>
  <div class="row justify-content-center">
    <div class="col-12 col-md-10 col-lg-8 col-xl-7">
      <div class="card card-app border-0 shadow">
        <!-- Cabeçalho do card -->
        <div class="card-header bg-success text-white text-center py-4 border-0">
          <div class="icone-topo mx-auto mb-2">
            <svg v-if="!editando" xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
              <path fill-rule="evenodd" d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 16 16">
              <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.5.5 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11z"/>
            </svg>
          </div>
          <h1 class="h4 mb-1">{{ editando ? 'Editar Cadastro' : 'Cadastro de Usuário' }}</h1>
          <p class="mb-0 small opacity-75">
            {{ editando ? 'Altere os dados e salve as alterações' : 'Preencha os dados abaixo para criar um novo cadastro' }}
          </p>
        </div>

        <div class="card-body p-4">
          <!-- Mensagem de sucesso -->
          <div v-if="sucesso" class="alert alert-success d-flex justify-content-between align-items-center">
            <span>✔ {{ sucesso }}</span>
            <RouterLink to="/usuarios" class="alert-link">Ver lista</RouterLink>
          </div>

          <form @submit.prevent="salvar" novalidate>
            <!-- Nome -->
            <div class="mb-3">
              <label for="nome" class="form-label fw-semibold">Nome completo</label>
              <div class="input-group has-validation">
                <span class="input-group-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                  </svg>
                </span>
                <input
                  id="nome"
                  v-model.trim="nome"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': erros.nome }"
                  placeholder="Ex.: Maria da Silva"
                />
                <div class="invalid-feedback">{{ erros.nome }}</div>
              </div>
            </div>

            <!-- E-mail -->
            <div class="mb-3">
              <label for="email" class="form-label fw-semibold">E-mail</label>
              <div class="input-group has-validation">
                <span class="input-group-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/>
                  </svg>
                </span>
                <input
                  id="email"
                  v-model.trim="email"
                  type="email"
                  class="form-control"
                  :class="{ 'is-invalid': erros.email }"
                  placeholder="Ex.: maria@email.com"
                />
                <div class="invalid-feedback">{{ erros.email }}</div>
              </div>
            </div>

            <!-- Telefone -->
            <div class="mb-4">
              <label for="telefone" class="form-label fw-semibold">Telefone</label>
              <div class="input-group has-validation">
                <span class="input-group-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
                  </svg>
                </span>
                <input
                  id="telefone"
                  :value="telefone"
                  @input="formatarTelefone"
                  type="tel"
                  maxlength="15"
                  class="form-control"
                  :class="{ 'is-invalid': erros.telefone }"
                  placeholder="(11) 91234-5678"
                />
                <div class="invalid-feedback">{{ erros.telefone }}</div>
              </div>
            </div>

            <!-- Botões -->
            <div class="d-grid gap-2 d-sm-flex">
              <button type="submit" class="btn btn-success btn-lg flex-sm-fill">
                {{ editando ? 'Salvar alterações' : 'Salvar cadastro' }}
              </button>
              <RouterLink v-if="editando" to="/usuarios" class="btn btn-outline-secondary btn-lg">Cancelar</RouterLink>
              <button v-else type="button" class="btn btn-outline-secondary btn-lg" @click="limpar">Limpar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// Se a rota tiver um id (/editar/123), a tela funciona em modo edição
const idEdicao = route.params.id ? Number(route.params.id) : null
const editando = idEdicao !== null

const nome = ref('')
const email = ref('')
const telefone = ref('')
const sucesso = ref('')
const erros = reactive({ nome: '', email: '', telefone: '' })

function lerUsuarios() {
  return JSON.parse(localStorage.getItem('usuarios')) || []
}

// No modo edição, preenche o formulário com os dados salvos
onMounted(() => {
  if (!editando) return

  const usuario = lerUsuarios().find((u) => u.id === idEdicao)
  if (!usuario) {
    router.push('/usuarios')
    return
  }

  nome.value = usuario.nome
  email.value = usuario.email
  telefone.value = usuario.telefone || ''
})

// Coloca a máscara (11) 91234-5678 enquanto o usuário digita
function formatarTelefone(evento) {
  let numeros = evento.target.value.replace(/\D/g, '').slice(0, 11)

  if (numeros.length > 10) {
    numeros = numeros.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1) $2-$3')
  } else if (numeros.length > 6) {
    numeros = numeros.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3')
  } else if (numeros.length > 2) {
    numeros = numeros.replace(/^(\d{2})(\d{0,5})$/, '($1) $2')
  } else if (numeros.length > 0) {
    numeros = numeros.replace(/^(\d{0,2})$/, '($1')
  }

  telefone.value = numeros
  evento.target.value = numeros
}

function validar() {
  erros.nome = nome.value.length < 3 ? 'Informe o nome (mínimo 3 letras).' : ''

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    erros.email = 'Informe um e-mail válido.'
  } else {
    // Não deixa cadastrar o mesmo e-mail duas vezes (ignorando o próprio cadastro na edição)
    const repetido = lerUsuarios().some(
      (u) => u.email.toLowerCase() === email.value.toLowerCase() && u.id !== idEdicao
    )
    erros.email = repetido ? 'Este e-mail já está cadastrado.' : ''
  }

  const telefoneNumeros = telefone.value.replace(/\D/g, '')

  if (telefoneNumeros.length < 10) {
    erros.telefone = 'Informe um telefone com DDD.'
  } else {
    // Não deixa cadastrar o mesmo telefone duas vezes (ignorando o próprio cadastro na edição)
    const repetido = lerUsuarios().some(
      (u) => (u.telefone || '').replace(/\D/g, '') === telefoneNumeros && u.id !== idEdicao
    )
    erros.telefone = repetido ? 'Este telefone já está cadastrado.' : ''
  }

  return !erros.nome && !erros.email && !erros.telefone
}

function limpar() {
  nome.value = ''
  email.value = ''
  telefone.value = ''
  erros.nome = erros.email = erros.telefone = ''
}

function salvar() {
  sucesso.value = ''
  if (!validar()) return

  const usuarios = lerUsuarios()

  if (editando) {
    // Atualiza o usuário existente e volta para a lista
    const atualizados = usuarios.map((u) =>
      u.id === idEdicao ? { ...u, nome: nome.value, email: email.value, telefone: telefone.value } : u
    )
    localStorage.setItem('usuarios', JSON.stringify(atualizados))
    router.push({ path: '/usuarios', query: { msg: 'atualizado' } })
    return
  }

  usuarios.push({
    id: Date.now(),
    nome: nome.value,
    email: email.value,
    telefone: telefone.value
  })
  localStorage.setItem('usuarios', JSON.stringify(usuarios))

  sucesso.value = 'Pessoa cadastrada com sucesso!'
  limpar()
  setTimeout(() => (sucesso.value = ''), 4000)
}
</script>

<style scoped>
.input-group-text {
  background: #f1f8f4;
  color: #198754;
}
</style>