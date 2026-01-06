require('dotenv').config();

function startApp() {
  console.log('App:', process.env.APP_NAME);

  if (process.env.MODE === 'development') {
    console.log('Running in DEVELOPMENT mode');
  }

  if (process.env.DEBUG === 'true') {
    console.log('Debug logs enabled');
  }

  console.log('App started');
}

startApp();
