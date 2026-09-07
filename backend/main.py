from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from routes.fish import router as fish_router


app = FastAPI()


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
                    "message": str(error["ctx"]["error"]),
                }
                for error in exc.errors()
            ],
        },
    )

app.include_router(fish_router)
