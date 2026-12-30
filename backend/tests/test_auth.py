import pytest
import auth

from auth import create_token, create_refresh_token


@pytest.mark.asyncio
async def test_login_success(client, test_admin):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "email": test_admin.email,
            "password": "TestPassword123!",
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert "access_token" in data
    assert data["user"]["email"] == test_admin.email
    assert data["user"]["id"] == test_admin.id
    assert "password" not in data["user"]
    assert "refresh_token" in response.cookies
    assert "refresh_token" not in data
    assert response.headers["cache-control"] == "no-store"


@pytest.mark.asyncio
async def test_login_wrong_password(client, test_admin):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "email": test_admin.email,
            "password": "WrongPassword123!",
        },
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_login_nonexistent_user(client):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "email": "unknown@example.com",
            "password": "TestPassword123!",
        },
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_login_missing_password(client):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "email": "admin@example.com",
        },
    )

    assert response.status_code == 400


@pytest.mark.asyncio
async def test_login_missing_email(client):
    response = await client.post(
        "/api/v1/users/login",
        json={
            "password": "TestPassword123!",
        },
    )

    assert response.status_code == 400


@pytest.mark.asyncio
async def test_validate_valid_token(auth_client, test_admin):
    response = await auth_client.post(
        "/api/v1/users/validateToken",
    )

    assert response.status_code == 200

    data = response.json()

    assert data["valid"] is True
    assert data["user"]["id"] == test_admin.id


@pytest.mark.asyncio
async def test_validate_missing_token(client):
    response = await client.post(
        "/api/v1/users/validateToken",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_validate_invalid_token(client):
    response = await client.post(
        "/api/v1/users/validateToken",
        headers={
            "Authorization": "Bearer invalid_token",
        },
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_refresh_token_success(auth_client):
    response = await auth_client.post(
        "/api/v1/users/refreshToken",
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.headers["cache-control"] == "no-store"


@pytest.mark.asyncio
async def test_refresh_token_missing_cookie(client):
    response = await client.post(
        "/api/v1/users/refreshToken",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_logout_success(auth_client):
    response = await auth_client.post(
        "/api/v1/users/logout",
    )

    assert response.status_code == 200
    assert "refresh_token" not in auth_client.cookies

    refresh_response = await auth_client.post(
        "/api/v1/users/refreshToken",
    )

    assert refresh_response.status_code == 401


@pytest.mark.asyncio
async def test_admin_access_with_valid_token(auth_client):
    response = await auth_client.get(
        "/api/v1/fish/admin",
        params={
            "language": "all",
            "publicationStatus": "all",
        },
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)

@pytest.mark.asyncio
async def test_expired_access_token(
    client, test_admin, monkeypatch
):
    monkeypatch.setattr(
        auth,
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        -1,
    )

    token = create_token({
        "user_id": test_admin.id,
        "email": test_admin.email,
    })

    response = await client.post(
        "/api/v1/users/validateToken",
        headers={
            "Authorization": f"Bearer {token}",
        },
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_expired_refresh_token(
    client, test_admin, monkeypatch
):
    monkeypatch.setattr(
        auth,
        "REFRESH_TOKEN_EXPIRE_HOURS",
        -1,
    )

    token = create_refresh_token({
        "user_id": test_admin.id,
    })

    client.cookies.set("refresh_token", token)

    response = await client.post(
        "/api/v1/users/refreshToken",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_refresh_token_as_access_token(
    client, test_admin
):
    token = create_refresh_token({
        "user_id": test_admin.id,
    })

    response = await client.post(
        "/api/v1/users/validateToken",
        headers={
            "Authorization": f"Bearer {token}",
        },
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_access_token_as_refresh_token(
    client, test_admin
):
    token = create_token({
        "user_id": test_admin.id,
        "email": test_admin.email,
    })

    client.cookies.set("refresh_token", token)

    response = await client.post(
        "/api/v1/users/refreshToken",
    )

    assert response.status_code == 401