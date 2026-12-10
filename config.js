// Push-értesítések (OneSignal). Az App ID nem titkos: a OneSignal irányítópultján
// Settings → Keys & IDs alatt található. Üresen hagyva a push-funkció rejtve marad.
window.APPCONFIG = {
  oneSignalAppId: 'fe84f544-bc96-4535-a438-e15fa2f92478',
  // Közös cicanapló + beosztás (Firebase Realtime Database URL-je, pl.
  // https://valami-default-rtdb.europe-west1.firebasedatabase.app). Üresen: csak ezen a telefonon.
  firebaseDbUrl: 'https://niki-napja-default-rtdb.europe-west1.firebasedatabase.app',
};
