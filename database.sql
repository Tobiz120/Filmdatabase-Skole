DROP DATABASE IF EXISTS FilmDatabase;
CREATE DATABASE FilmDatabase;
USE FilmDatabase;

CREATE TABLE Sjanger (
    SjangerId INT AUTO_INCREMENT PRIMARY KEY,
    Navn VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Film (
    FilmId INT AUTO_INCREMENT PRIMARY KEY,
    Tittel VARCHAR(100) NOT NULL,
    Spilletid INT NOT NULL,
    Produksjonsar YEAR NOT NULL,
    Regissor VARCHAR(100) NOT NULL,
    SjangerId INT NOT NULL,
    FOREIGN KEY (SjangerId) REFERENCES Sjanger(SjangerId)
);

INSERT INTO Sjanger (Navn) VALUES
('Drama'),
('Action'),
('Komedie'),
('Thriller'),
('Fantasy'),
('Sci-Fi'),
('Tegnefilm');

INSERT INTO Film (Tittel, Spilletid, Produksjonsar, Regissor, SjangerId) VALUES
('The Shawshank Redemption', 142, 1994, 'Frank Darabont', 1),
('The Dark Knight', 152, 2008, 'Christopher Nolan', 2),
('Forrest Gump', 142, 1994, 'Robert Zemeckis', 1),
('Inception', 148, 2010, 'Christopher Nolan', 6),
('The Matrix', 136, 1999, 'Wachowski', 6),
('The Lion King', 88, 1994, 'Roger Allers', 7),
('Parasite', 132, 2019, 'Bong Joon Ho', 4),
('Gladiator', 155, 2000, 'Ridley Scott', 2),
('Titanic', 195, 1997, 'James Cameron', 1),
('Jurassic Park', 127, 1993, 'Steven Spielberg', 6),
('The Avengers', 143, 2012, 'Joss Whedon', 2),
('The Hangover', 100, 2009, 'Todd Phillips', 3),
('Joker', 122, 2019, 'Todd Phillips', 1),
('Harry Potter and the Sorcerer''s Stone', 152, 2001, 'Chris Columbus', 5),
('Frozen', 102, 2013, 'Chris Buck', 7),
('Se7en', 127, 1995, 'David Fincher', 4),
('Mad Max: Fury Road', 120, 2015, 'George Miller', 2);
