function initStore() {
  if (!localStorage.getItem('skillhub_users')) {
    localStorage.setItem('skillhub_users', JSON.stringify([]));
  }
  if (!localStorage.getItem('skillhub_services')) {
    localStorage.setItem('skillhub_services', JSON.stringify([]));
  }
  if (!localStorage.getItem('skillhub_jobs')) {
    localStorage.setItem('skillhub_jobs', JSON.stringify([]));
  }
}

initStore();