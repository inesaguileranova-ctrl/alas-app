export function loadProfile() {
  try {
    const saved = localStorage.getItem('alas_profile')
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    console.error('Error loading profile:', error)
    return null
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem('alas_profile', JSON.stringify(profile))
    return true
  } catch (error) {
    console.error('Error saving profile:', error)
    return false
  }
}

export function saveDiaryEntry(id, entry) {
  try {
    const entries = JSON.parse(localStorage.getItem('alas_diary') || '{}')
    entries[id] = entry
    localStorage.setItem('alas_diary', JSON.stringify(entries))
    return true
  } catch (error) {
    console.error('Error saving diary entry:', error)
    return false
  }
}

export function loadDiaryEntry(id) {
  try {
    const entries = JSON.parse(localStorage.getItem('alas_diary') || '{}')
    return entries[id] || null
  } catch (error) {
    console.error('Error loading diary entry:', error)
    return null
  }
}
