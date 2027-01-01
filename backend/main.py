import os
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse, HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from services.EducationMaterialsService import MATERIALS_ROOT
from routes.fish import router as fish_router
from routes.water_etiquette import router as eco_tips_router
from routes.users import router as users_router
from routes.education_materials import router as education_materials_router
from routes.fishing_methods import router as fishing_methods_router
from routes.fishing_techniques import router as fishing_techniques_router
from routes.article_tags import router as article_tags_router
from routes.articles import router as articles_router
from routes.weather import router as wheater_router

from fastapi.openapi.docs import get_swagger_ui_html
from routes.dashboard import router as dashboard_router

from services.FishService import UPLOAD_DIR


app = FastAPI(docs_url=None)

app.include_router(dashboard_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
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

app.include_router(fish_router)
app.include_router(eco_tips_router)
app.include_router(users_router)
app.include_router(education_materials_router)
app.include_router(fishing_methods_router)
app.include_router(fishing_techniques_router)
app.include_router(article_tags_router)
app.include_router(articles_router)
app.include_router(wheater_router)

BASE_DIR = Path(__file__).resolve().parent.parent

FISH_IMAGES_DIR = Path(
    os.getenv(
        "FISH_IMAGES_DIR",
        str(BASE_DIR / "materials" / "fish")
    )
)
MATERIALS_ROOT.mkdir(parents=True, exist_ok=True)

FISH_IMAGES_DIR.mkdir(parents=True, exist_ok=True)
MATERIALS_ROOT.mkdir(parents=True, exist_ok=True)


app.mount("/materials", StaticFiles(directory=MATERIALS_ROOT), name="materials")

app.mount("/materials/fish", StaticFiles(directory=UPLOAD_DIR), name="fish")


DIST_DIR = Path(__file__).resolve().parent.parent / "frontend" / "dist"

if not DIST_DIR.exists():
    raise RuntimeError(
        f"Frontend build directory not found: {DIST_DIR}"
    )

ASSETS_DIR = DIST_DIR / "assets"

if ASSETS_DIR.exists():
    app.mount(
        "/assets",
        StaticFiles(directory=ASSETS_DIR),
        name="frontend-assets",
    )


@app.get("/", include_in_schema=False)
async def serve_root():
    return FileResponse(DIST_DIR / "index.html")


@app.get("/{full_path:path}", include_in_schema=False)
async def serve_frontend(full_path: str):

    requested_file = (DIST_DIR / full_path).resolve()

    if DIST_DIR.resolve() not in requested_file.parents:
        raise HTTPException(status_code=404, detail="Not found")

    if requested_file.is_file():
        return FileResponse(requested_file)

    if Path(full_path).suffix:
        raise HTTPException(status_code=404, detail="Asset not found")

    return FileResponse(DIST_DIR / "index.html")