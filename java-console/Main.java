public class Main {
    public static void main(String[] args) {

        ZoneCouverture z1 = new ZoneCouverture("Tunis",  "Fibre");
        ZoneCouverture z2 = new ZoneCouverture("Sousse", "5G");

        Historique     h     = new Historique();
        Carte          carte = new Carte();
        Utilisateur    user  = new Utilisateur("Ali");
        Administrateur admin = new Administrateur("admin01");

        user.verifier("Rue Tunis 12",  z1, h);
        user.verifier("Avenue Sousse", z2, h);
        user.verifier("Rue Sfax 5",    z1, h);

        user.consulterHistorique(h);

        admin.mettreAJour(z2, "Sousse-Nord", "Fibre");
        admin.voirRapport(h);

        System.out.println("\n--- Carte ---");
        carte.afficherZone(z1);
        carte.afficherZone(z2);
        carte.afficherAdresse("Rue Tunis 12");
    }
}