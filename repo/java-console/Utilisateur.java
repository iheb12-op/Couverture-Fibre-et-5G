public class Utilisateur {
    String nom;

    Utilisateur(String nom) {
        this.nom = nom;
    }

    void verifier(String adresse, ZoneCouverture zone, Historique historique) {
        System.out.println("\n" + nom + " verifie : " + adresse);
        if (adresse.contains(zone.region)) {
            System.out.println("  => Eligible (" + zone.type + ")");
        } else {
            System.out.println("  => Non eligible");
        }
        historique.ajouter(adresse);
    }

    void consulterHistorique(Historique historique) {
        System.out.println("\n" + nom + " consulte :");
        historique.afficher();
    }
}