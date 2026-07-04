public class Administrateur {
    String identifiant;

    Administrateur(String identifiant) {
        this.identifiant = identifiant;
    }

    void mettreAJour(ZoneCouverture zone, String region, String type) {
        zone.region = region;
        zone.type = type;
        System.out.println("\nAdmin met a jour : " + zone.region + " (" + zone.type + ")");
    }

    void voirRapport(Historique historique) {
        System.out.println("\nAdmin [" + identifiant + "] rapport :");
        historique.afficher();
    }
}