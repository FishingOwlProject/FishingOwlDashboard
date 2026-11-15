from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from routes.fish import router as fish_router
from routes.eco_tips import router as eco_tips_router
from routes.recipes import router as recipes_router
from routes.users import router as users_router
from routes.education_materials import router as education_materials_router
from routes.catch_records import router as catch_records_router
from routes.favorites import router as favorites_router
from routes.fishing_journals import router as fishing_journals_router
from routes.record_photos import router as record_photos_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://192.168.100.2:5173",
        "https://localhost:5173",
        "https://192.168.100.2:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError,
):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "status": "error",
            "message": "Validation error",
            "details": [
                {
                    "field": ".".join(str(x) for x in error["loc"]),
                    "message": error["msg"],
                }
                for error in exc.errors()
            ],
        },
    )

@app.exception_handler(HTTPException)
async def http_exception_handler(
    request: Request,
    exc: HTTPException,
):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "status": "error",
            "message": "Exists error",
            "details": [
                {
                    "field": "body",
                    "message": exc.detail,
                }
            ]
        },
    )


app.include_router(fish_router)
app.include_router(eco_tips_router)
app.include_router(recipes_router)
app.include_router(users_router)
app.include_router(education_materials_router)
app.include_router(catch_records_router)
app.include_router(favorites_router)
app.include_router(fishing_journals_router)
app.include_router(record_photos_router)
