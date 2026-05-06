# WeatherWidget

## Creating Environment

To create your environment just copy the `environment.example.ts` file located in the `src/environments/` folder and rename the copy to `environment.development.ts`. 

Then, open your new `environment.development.ts` file and replace the placeholder with your actual OpenWeatherMap API key:
```typescript
  weatherApiKey: 'API_KEY_HERE',
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.
