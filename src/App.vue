<template>
  <div class="min-vh-100 d-flex flex-column bg-light">
    <nav class="navbar navbar-expand navbar-dark bg-success shadow-sm mb-5">
      <div class="container">
        <span class="navbar-brand fw-bold d-flex align-items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
            <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"/>
          </svg>
          Cadastro Vue
        </span>
        <div class="navbar-nav gap-2">
          <RouterLink to="/" class="nav-link" active-class="active">Cadastro</RouterLink>
          <RouterLink to="/usuarios" class="nav-link" active-class="active">Usuários</RouterLink>
        </div>
      </div>
    </nav>

    <main class="container pb-5 flex-grow-1">
      <!-- A key faz a tela recarregar ao trocar entre "Cadastro" e "Editar"
           (path, e não fullPath, para não perder a mensagem de "atualizado") -->
      <RouterView :key="$route.path" />
    </main>

    <footer class="text-center text-muted small py-4 border-top bg-white">
      Ednaldo da Silva Lopes · Cadastro Vue · 2026
    </footer>
  </div>
</template>

<style>
/* Links do menu mais legíveis */
.navbar .nav-link {
  color: rgba(255, 255, 255, 0.85) !important;
  border-bottom: 2px solid transparent;
}

.navbar .nav-link:hover {
  color: #fff !important;
}

.navbar .nav-link.active {
  color: #fff !important;
  font-weight: 600;
  border-bottom-color: #fff;
}

/* Mesmo visual de card nas duas telas */
.card-app {
  border-radius: 12px;
  overflow: hidden;
}

.icone-topo {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>