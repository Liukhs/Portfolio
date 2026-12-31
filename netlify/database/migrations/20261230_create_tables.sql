CREATE TABLE projects (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(nome) <= 100),
  anno INTEGER NOT NULL,
  description TEXT NOT NULL,
  url TEXT NOT NULL
);

CREATE TABLE project_images(
  id INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  position INTEGER NOT NULL
);

CREATE TABLE project_stack(
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  tecnologia TEXT NOT NULL,
  PRIMARY KEY (project_id, tecnologia)
)