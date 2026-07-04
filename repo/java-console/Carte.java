public class Carte {

    void afficherAdresse(String adresse) {
        System.out.println("[Carte] Adresse : " + adresse);
    }

    void afficherZone(ZoneCouverture z) {
        System.out.println("[Carte] Zone : " + z.region + " (" + z.type + ")");
    }
}