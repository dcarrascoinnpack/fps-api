# FPS API

API REST interna para consultar datos de producción desde SQL Server FPS_PRODUCCION.

## Endpoints

### Health

GET /api/health

### Producción

GET /api/produccion/test-db

GET /api/produccion/procesos-por-np/:np

GET /api/produccion/procesos-por-ot/:ot

## Seguridad

Los endpoints de producción requieren header:

x-api-key: TU_API_KEY

## Ejecutar en desarrollo

npm run dev

## Ejecutar en producción

npm start
# fps-api
