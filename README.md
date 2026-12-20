# react-native-production-starter

React Native packing checklist with duplicate prevention.

**Developer preview · MIT**

Enter the same trimmed item twice. Each exact label appears once. This starter stores items only for the current session.

Use Node 22 and an Expo SDK 54 development client. Run npm start after installation. CI tests the model and produces an Android JavaScript bundle. A native device run is still needed.

## Check locally

```sh
npm install
npm test
npx expo export --platform android
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
