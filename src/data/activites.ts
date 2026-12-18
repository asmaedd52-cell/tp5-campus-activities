export type Activite={
    ID:string,
    Nom: string,
    Capacité: number,
    Categorie:string;
    Inscrits:number,
    Restantes:number,
};

export const activites:Activite[]=[
 {ID: "a1", Nom: "Atelier Expo", Capacité: 12, Categorie: "Atelier", Inscrits: 9, Restantes: 3},
{ID: "a2", Nom: "Initiation Git", Capacité: 18, Categorie: "Atelier", Inscrits: 18, Restantes: 0},
{ID: "a3", Nom: "Conférence IA", Capacité: 60, Categorie: "Conférence", Inscrits: 45, Restantes: 15},
{ID: "a4", Nom: "Visite laboratoire", Capacité: 15, Categorie: "Visite", Inscrits: 12, Restantes: 3},
{ID: "a5", Nom: "UX mobile", Capacité: 20, Categorie: "Atelier", Inscrits: 11, Restantes: 9},
{ID: "a6", Nom: "Forum stages", Capacité: 80, Categorie: "Forum", Inscrits: 70, Restantes: 10},

];
