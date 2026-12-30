import pytest


@pytest.mark.asyncio
async def test_get_all_fish(client):
    response = await client.get(
        "/api/v1/fish",
        params={"language": "all"},
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)
    assert response.json() == []


@pytest.mark.asyncio
async def test_get_nonexistent_fish(client):
    response = await client.get(
        "/api/v1/fish/999999",
        params={"language": "pl"},
    )

    assert response.status_code == 404


@pytest.mark.asyncio
async def test_get_fish_invalid_language(client):
    response = await client.get(
        "/api/v1/fish",
        params={"language": "de"},
    )

    assert response.status_code == 400


@pytest.mark.asyncio
async def test_get_fish_missing_language(client):
    response = await client.get(
        "/api/v1/fish",
    )

    assert response.status_code == 400


@pytest.mark.asyncio
async def test_get_fish_polish_language(client):
    response = await client.get(
        "/api/v1/fish",
        params={"language": "pl"},
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


@pytest.mark.asyncio
async def test_get_fish_english_language(client):
    response = await client.get(
        "/api/v1/fish",
        params={"language": "en"},
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


@pytest.mark.asyncio
async def test_search_nonexistent_fish(client):
    response = await client.get(
        "/api/v1/fish/search/NieistniejacaRyba",
        params={"language": "pl"},
    )

    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.asyncio
async def test_get_fish_invalid_id(client):
    response = await client.get(
        "/api/v1/fish/abc",
        params={"language": "pl"},
    )

    assert response.status_code == 400


@pytest.mark.asyncio
async def test_get_fish_invalid_detail_language(client):
    response = await client.get(
        "/api/v1/fish/1",
        params={"language": "all"},
    )

    assert response.status_code == 400

@pytest.mark.asyncio
async def test_invalid_publication_status(auth_client):
    response = await auth_client.get(
        "/api/v1/fish/admin",
        params={
            "language": "all",
            "publicationStatus": "invalid",
        },
    )

    assert response.status_code == 400