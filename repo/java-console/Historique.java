import java.util.ArrayList;

public class Historique {
    ArrayList<String> liste = new ArrayList<>();

    void ajouter(String adresse) {
        liste.add(adresse);
    }

    void afficher() {
        System.out.println("--- Historique ---");
        for (String a : liste) {
            System.out.println("  - " + a);
        }
    }
}