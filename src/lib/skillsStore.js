export const SKILLS_STORAGE_KEY = "portfolio_skills_v1"

export const DEFAULT_SKILLS = [
  { name: "React", level: "82%" },
  { name: "JavaScript", level: "85%" },
  { name: "HTML", level: "92%" },
  { name: "CSS", level: "88%" },
  { name: "Node.js", level: "75%" },
  { name: "Express", level: "72%" },
  { name: "MongoDB", level: "70%" },
  { name: "Python", level: "78%" },
  { name: "Git", level: "85%" },
  { name: "GitHub", level: "88%" },
  { name: "Postman", level: "72%" },
  { name: "VS Code", level: "95%" },
]

export function loadSkills() {
  try {
    const raw = localStorage.getItem(SKILLS_STORAGE_KEY)
    if (!raw) return DEFAULT_SKILLS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SKILLS
  } catch {
    return DEFAULT_SKILLS
  }
}

export function saveSkills(list) {
  localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(list))
  window.dispatchEvent(new CustomEvent("portfolioskills", { detail: list }))
  return list
}

export function resetSkills() {
  localStorage.removeItem(SKILLS_STORAGE_KEY)
  window.dispatchEvent(
    new CustomEvent("portfolioskills", { detail: DEFAULT_SKILLS })
  )
  return DEFAULT_SKILLS
}
