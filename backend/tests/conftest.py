import pytest_asyncio

from auth import get_auth_db, hash_password
from models.user import User

from httpx import ASGITransport, AsyncClient
from sqlalchemy import text
from sqlalchemy.engine import make_url
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    create_async_engine,
)

from db import Base, DATABASE_URL, get_db
from main import app
from models.fish import Fish, FishTranslation
from services import FishService


TEST_DATABASE_URL = make_url(DATABASE_URL).set(
    database="fishingowl_test"
)


@pytest_asyncio.fixture
async def db_connection():
    engine = create_async_engine(
        TEST_DATABASE_URL,
        echo=False,
    )

    try:
        async with engine.connect() as connection:
            transaction = await connection.begin()

            try:
                database_name = await connection.scalar(
                    text("SELECT current_database()")
                )

                if database_name != "fishingowl_test":
                    raise RuntimeError(
                        "Testy wymagają bazy fishingowl_test."
                    )

                await connection.run_sync(
                    lambda conn: Base.metadata.create_all(
                        bind=conn,
                        tables=[
                            Fish.__table__,
                            FishTranslation.__table__,
                            User.__table__,
                        ],
                    )
                )

                yield connection

            finally:
                await transaction.rollback()

    finally:
        await engine.dispose()


@pytest_asyncio.fixture
async def client(db_connection, tmp_path, monkeypatch):
    async def override_get_db():
        async with AsyncSession(
            bind=db_connection,
            expire_on_commit=False,
            join_transaction_mode="create_savepoint",
        ) as session:
            yield session

    async def override_get_auth_db():
        async with AsyncSession(
            bind=db_connection,
            expire_on_commit=False,
            join_transaction_mode="create_savepoint",
        ) as session:
            async with session.begin():
                yield session

    monkeypatch.setattr(
        FishService,
        "UPLOAD_DIR",
        tmp_path,
    )

    monkeypatch.setitem(
        app.dependency_overrides,
        get_db,
        override_get_db,
    )

    monkeypatch.setitem(
        app.dependency_overrides,
        get_auth_db,
        override_get_auth_db,
    )

    transport = ASGITransport(app=app)

    async with AsyncClient(
        transport=transport,
        base_url="http://test",
    ) as test_client:
        yield test_client

@pytest_asyncio.fixture
async def test_admin(db_connection):
    async with AsyncSession(
        bind=db_connection,
        expire_on_commit=False,
        join_transaction_mode="create_savepoint",
    ) as session:

        admin = User(
            email="admin@example.com",
            password=hash_password("TestPassword123!"),
        )

        session.add(admin)

        await session.commit()

        return admin

@pytest_asyncio.fixture
async def auth_client(client, test_admin):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "email": test_admin.email,
            "password": "TestPassword123!",
        },
    )

    assert response.status_code == 200

    token = response.json()["access_token"]

    client.headers.update({
        "Authorization": f"Bearer {token}",
    })

    return client