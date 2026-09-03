from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from routes.fish import router as fish_router

app = FastAPI()

# Implement inserting data about recipes, diets, equipments, habitats


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content={
            "status": "error",
            "message": "Validation error",
            "details": exc.errors(),
            "data": exc.body
        }
    )

app.include_router(fish_router)