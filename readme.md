# Bprog – Recruitment Task

## 🎯 Cel zadania

W ramach zadania rekrutacyjnego skupiłem się na możliwie jak najwierniejszym odwzorowaniu widoków z Figma oraz zastosowaniu dobrych praktyk architektonicznych i jakościowych w środowisku React Native (Expo).

---

## 🎨 Odwzorowanie designu

### Ikony

- **Eye Icon** – użyta z `lucide-react-native` zamiast eksportu z Figma, w celu zachowania spójności systemu ikon w całej aplikacji  
- **Fingerprint Icon** – użyta z `lucide-react-native`, aby utrzymać jednolity styl ikon  
- **Ikona ołówka** – zastąpiona odpowiednikiem z `lucide-react-native` dla zachowania spójności wizualnej  

### Typografia

- Zastosowana czcionka: **Figtree**  
- W projekcie Figma nie był dostępny guidesheet typograficzny  
- Rozmiary i wagi fontu zostały odtworzone na podstawie dostępnych danych  
- Letter spacing został oszacowany tam, gdzie nie było dokładnych wartości  

---

## 🔐 Ekran logowania – zaimplementowane elementy

### UX / UI

- Zwiększona przestrzeń przy widocznej klawiaturze  
- Obsługa stanów błędu dla inputów  
- Przycisk „Zaloguj się” w stanie `disabled` przy niespełnionej walidacji  
- Loading state podczas procesu logowania  
- Obsługa kliknięć przycisków bez pełnej funkcjonalności (komunikat dla użytkownika: „Funkcjonalność w trakcie implementacji”)  
- Podstawowe wsparcie dla trybu dark theme  

### Walidacja i jakość kodu

- Walidacja formularza z wykorzystaniem **Zod**  
- Reużywalne komponenty oparte o `react-native-paper`  
- Wykorzystanie hooków (np. `useCallback`) w celu optymalizacji renderów  
- Modularna i skalowalna struktura komponentów  

---

## 📝 Dodatkowo zaimplementowane

- Widok alternatywnego logowania („Logowanie przez wniosek”) zgodnie z dostarczonym designem  

---

## 🧠 Podsumowanie

W zadaniu skupiłem się na:

- Maksymalnym odwzorowaniu widoków z Figma  
- Zachowaniu spójności wizualnej (system ikon)  
- Implementacji czytelnej i bezpiecznej walidacji (Zod)  
- Budowie skalowalnej i uporządkowanej architektury  
- Uwzględnieniu produkcyjnych stanów UX (loading, disabled, error handling)

Celem było nie tylko odwzorowanie UI, ale również zaprezentowanie jakości implementacji, dbałości o szczegóły oraz podejścia do struktury kodu w realnym projekcie.



<img width="1170" height="2532" alt="Simulator Screenshot - iPhone 13 - 2026-02-22 at 00 30 19" src="https://github.com/user-attachments/assets/c5013996-3f3e-40a1-8a58-5444941a766d" />
<img width="1170" height="2532" alt="Simulator Screenshot - iPhone 13 - 2026-02-22 at 00 30 38" src="https://github.com/user-attachments/assets/d767b425-03fd-4e7c-8970-ca42b8c5ac52" />



 <img width="1170" height="2532" alt="Simulator Screenshot - iPhone 13 - 2026-02-22 at 00 32 22" src="https://github.com/user-attachments/assets/f71c869b-65f1-4d84-bacc-eb8d676e9a52" />
