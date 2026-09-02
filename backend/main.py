from fastapi import FastAPI
from sqlalchemy import text

from db import SessionLocal

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/fish")
async def get_all_fish():

    db = SessionLocal()

    try:
        result = db.execute(
            text("""
                SELECT *
                FROM fish f
                JOIN fish_pl_translations fpl
                ON fpl.fish_id = f.id
            """)
        )

        fish = result.mappings().all()

        return fish

    finally:
        db.close()