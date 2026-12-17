import NotPaneli from "./components/not/NotPaneli";
import GorevPaneli from "./components/gorev/GorevPaneli";

// İki bölüm birbirinden bağımsızdır; her biri kendi state'ini tutar.
function App() {
  return (
    <main className="sayfa">
      <h1>İnternet Programlama – Vize Ödevi</h1>
      <p className="alt-baslik">Sümeye Kaya · 25580102</p>

      <NotPaneli />
      <GorevPaneli />
    </main>
  );
}

export default App;
