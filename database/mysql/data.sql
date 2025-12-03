-- Utiliser la base de données
USE user_service;

-- Insérer des utilisateurs de test
INSERT INTO users (name, email) VALUES
('Jean Dupont', 'jean.dupont@example.com'),
('Marie Martin', 'marie.martin@example.com'),
('Pierre Bernard', 'pierre.bernard@example.com'),
('Sophie Durand', 'sophie.durand@example.com'),
('Lucas Moreau', 'lucas.moreau@example.com');

-- Vérifier les données insérées
SELECT * FROM users;