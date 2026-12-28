from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse, HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.staticfiles import StaticFiles

from services.EducationMaterialsService import MATERIALS_ROOT
from routes.fish import router as fish_router
from routes.eco_tips import router as eco_tips_router
from routes.recipes import router as recipes_router
from routes.users import router as users_router
from routes.education_materials import router as education_materials_router
from routes.protected_catches import router as protected_catches_router
from routes.fishing_methods import router as fishing_methods_router
from routes.fishing_techniques import router as fishing_techniques_router
from routes.fishing_rigs import router as fishing_rigs_router
from routes.article_tags import router as article_tags_router
from routes.articles import router as articles_router
from routes.weather import router as wheater_router

from fastapi.openapi.docs import get_swagger_ui_html


app = FastAPI(docs_url=None)

app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static",
)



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

@app.get("/docs", include_in_schema=False)
async def custom_swagger_ui():
    response = get_swagger_ui_html(
        openapi_url=app.openapi_url,
        title="API Documentation",
    )

    html = response.body.decode("utf-8")

    html = html.replace(
        "</head>",
        '<link rel="stylesheet" href="/static/swagger-dark.css">\n</head>',
    )

    return HTMLResponse(
        content=html,
        status_code=response.status_code,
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

app.mount(
    "/fish",
    StaticFiles(directory="../materials/fish"),
    name="fish"
)

app.include_router(fish_router)
app.include_router(eco_tips_router)
app.include_router(recipes_router)
app.include_router(users_router)
app.include_router(education_materials_router)
app.include_router(protected_catches_router)
app.include_router(fishing_methods_router)
app.include_router(fishing_techniques_router)
app.include_router(fishing_rigs_router)
app.include_router(article_tags_router)
app.include_router(articles_router)
app.include_router(wheater_router)


MATERIALS_ROOT.mkdir(parents=True, exist_ok=True)
app.mount("/materials", StaticFiles(directory=MATERIALS_ROOT), name="materials")