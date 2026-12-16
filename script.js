let ogrenciler = JSON.parse(localStorage.getItem("ogrenciler")) || [];
// localStorage'da kayıtlı öğrencileri alır.
// Kayıt yoksa boş bir dizi oluşturur.


function ogrenciEkle() {
    // Yeni öğrenci ekleme işlemini gerçekleştirir.

    let ad = document.getElementById("ad").value;
    // Ad kutusuna girilen bilgiyi alır.

    let soyad = document.getElementById("soyad").value;
    // Soyad kutusuna girilen bilgiyi alır.

    let numara = document.getElementById("numara").value;
    // Öğrenci numarası kutusuna girilen bilgiyi alır.

    let sinif = document.getElementById("sinif").value;
    // Sınıf kutusuna girilen bilgiyi alır.


    if (ad === "" || soyad === "" || numara === "" || sinif === "") {
        // Alanlardan herhangi biri boş bırakılmış mı kontrol eder.

        alert("Lütfen tüm alanları doldurunuz.");
        // Kullanıcıya uyarı mesajı gösterir.

        return;
        // Fonksiyonu durdurur.
    }


    let numaraKontrol = ogrenciler.some(function(ogrenci) {
        // Kayıtlı öğrenciler arasında aynı numara var mı kontrol eder.

        return ogrenci.numara === numara;
        // Girilen numara ile kayıtlı numarayı karşılaştırır.
    });


    if (numaraKontrol) {
        // Aynı öğrenci numarası varsa çalışır.

        alert("Bu öğrenci numarası zaten kayıtlı!");
        // Kullanıcıya aynı numaranın kayıtlı olduğunu bildirir.

        return;
        // Yeni öğrencinin eklenmesini engeller.
    }


    let ogrenci = {
        // Yeni öğrencinin bilgilerini bir nesne olarak oluşturur.

        ad: ad,
        // Öğrencinin adını kaydeder.

        soyad: soyad,
        // Öğrencinin soyadını kaydeder.

        numara: numara,
        // Öğrencinin numarasını kaydeder.

        sinif: sinif,
        // Öğrencinin sınıfını kaydeder.

        tarih: new Date().toLocaleDateString("tr-TR"),
    };


    ogrenciler.push(ogrenci);
    // Yeni öğrenciyi öğrenci listesine ekler.


    localStorage.setItem("ogrenciler", JSON.stringify(ogrenciler));
    // Öğrenci listesini localStorage'a kaydeder.


    alert("Öğrenci başarıyla eklendi!");
    // Öğrenci eklendiğinde kullanıcıya bilgi verir.


    document.getElementById("ad").value = "";
    // Ad kutusunu temizler.

    document.getElementById("soyad").value = "";
    // Soyad kutusunu temizler.

    document.getElementById("numara").value = "";
    // Numara kutusunu temizler.

    document.getElementById("sinif").value = "";
    // Sınıf kutusunu temizler.


    ogrencileriGoster();
    // Güncellenen öğrenci listesini ekranda gösterir.
}


function ogrencileriGoster() {
    // Kayıtlı öğrencileri tabloda gösterir.

    let tablo = document.getElementById("ogrenciListesi");
    // HTML'deki öğrenci listesi tablosunu bulur.

    tablo.innerHTML = "";
    // Tabloyu temizler.


    ogrenciler.forEach(function(ogrenci, index) {
        // Listedeki her öğrenci için işlem yapar.

        tablo.innerHTML += `
            <tr>
                <td>${index+1}</td>
                <td>${ogrenci.ad}</td>
                <td>${ogrenci.soyad}</td>
                <td>${ogrenci.numara}</td>
                <td>${ogrenci.sinif}</td>
                <td>${ogrenci.tarih}</td>

                <td>
                    <button 
                        class="btn btn-danger btn-sm" 
                        onclick="ogrenciSil(${index})">
                        Sil
                    </button>
                </td>
            </tr>
        `;
        // Öğrencinin bilgilerini tabloya ekler.
        // Sil butonunu da öğrencinin yanına ekler.
    });
}


function ogrenciSil(index) {
    // Seçilen öğrenciyi silme işlemini gerçekleştirir.

    ogrenciler.splice(index, 1);
    // Listedeki seçilen öğrenciyi siler.


    localStorage.setItem("ogrenciler", JSON.stringify(ogrenciler));
    // Güncellenen listeyi tekrar localStorage'a kaydeder.


    ogrencileriGoster();
    // Güncellenen öğrenci listesini ekranda gösterir.


    alert("Öğrenci silindi!");
    // Öğrencinin silindiğini kullanıcıya bildirir.
}


ogrencileriGoster();
// Sayfa açıldığında localStorage'daki öğrencileri tabloya getirir.