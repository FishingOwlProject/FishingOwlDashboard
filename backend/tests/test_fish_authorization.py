import pytest


@pytest.mark.asyncio
async def test_get_admin_fish_without_token(client):
    response = await client.get(
        "/api/v1/fish/admin",
        params={"language": "all"},
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_search_admin_fish_without_token(client):
    response = await client.get(
        "/api/v1/fish/admin/search/Karp",
        params={"language": "pl"},
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_admin_fish_by_id_without_token(client):
    response = await client.get(
        "/api/v1/fish/admin/1",
        params={"language": "pl"},
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_create_fish_without_token(client):
    response = await client.post(
        "/api/v1/fish",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_update_fish_without_token(client):
    response = await client.put(
        "/api/v1/fish/1",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_delete_fish_without_token(client):
    response = await client.delete(
        "/api/v1/fish/1",
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_toggle_publication_without_token(client):
    response = await client.patch(
        "/api/v1/fish/1/togglePublication",
        params={"language": "pl"},
    )

    assert response.status_code == 401


@pytest.mark.asyncio
async def test_add_translation_without_token(client):
    response = await client.post(
        "/api/v1/fish/1/fishTranslation",
        json={
            "language": "en",
            "name": "Carp",
            "family": "Cyprinidae",
            "habitatType": "Freshwater",
            "description": "A freshwater fish.",
        },
    )

    assert response.status_code == 401