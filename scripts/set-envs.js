

const { writeFileSync, mkdirSync } = require ( 'fs' )

//Leer variable de entorno
require( 'dotenv').config();

//Definimos los path.
const targetPath = './src/environments/environment.ts'
const targetPathDev = './src/environments/environment.development.ts'

//Leemos var de entorno del process env, puramente node.
const mapboxKey = process.env[ 'MAPBOX_KEY' ];

//Si no existe, arrojamos error de que este es el cont del archivo.
if ( !mapboxKey) {
  throw new Error('MAXBOX_KEY is not set')
}

//Pasa por aqui para posteriormente crearse en los paths de abajo.
const envFileContent = `
export const environment = {
  mapboxKey: "${ mapboxKey }"
};
`;

mkdirSync('./src/environments', { recursive: true} );

//Se crea en estos dos paths
writeFileSync( targetPath, envFileContent );
writeFileSync( targetPathDev, envFileContent );
