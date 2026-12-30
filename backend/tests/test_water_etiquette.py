import pytest


URL = "/api/v1/waterEtiquette"


@pytest.fixture
async def created_tip(auth_client):
    response = await auth_client.post(
        URL,
        json={
            "title": "Dbaj o czystość",
            "description": "Zabieraj swoje śmieci po zakończeniu wędkowania.",
            "language": "pl",
        },
    )

    assert response.status_code == 201, response.text

    return response.json()


@pytest.mark.asyncio
async def test_create_tip(created_tip):
    assert created_tip["id"] > 0
    assert created_tip["title"] == "Dbaj o czystość"
    assert created_tip["language"] == "pl"
    assert created_tip["isPublished"] is False


@pytest.mark.asyncio
async def test_get_tip(auth_client, created_tip):
    response = await auth_client.get(
        f"{URL}/admin/{created_tip['id']}",
        params={"language": "pl"},
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["id"] == created_tip["id"]
    assert data["title"] == created_tip["title"]
    assert data["description"] == created_tip["description"]


@pytest.mark.asyncio
async def test_update_tip(auth_client, created_tip):
    response = await auth_client.put(
        f"{URL}/{created_tip['id']}",
        json={
            "title": "Zmieniony tytuł",
            "description": "Zaktualizowana treść porady.",
            "language": "pl",
        },
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["title"] == "Zmieniony tytuł"
    assert data["description"] == "Zaktualizowana treść porady."


@pytest.mark.asyncio
async def test_publish_tip(auth_client, created_tip):
    tip_id = created_tip["id"]

    response = await auth_client.patch(
        f"{URL}/{tip_id}/publication",
        params={"language": "pl"},
    )

    assert response.status_code == 204

    public_response = await auth_client.get(
        f"{URL}/{tip_id}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert public_response.status_code == 200
    assert public_response.json()["isPublished"] is True


@pytest.mark.asyncio
async def test_delete_tip(auth_client, created_tip):
    tip_id = created_tip["id"]

    response = await auth_client.delete(
        f"{URL}/{tip_id}",
    )

    assert response.status_code == 204

    check_response = await auth_client.get(
        f"{URL}/admin/{tip_id}",
        params={"language": "pl"},
    )

    assert check_response.status_code == 404