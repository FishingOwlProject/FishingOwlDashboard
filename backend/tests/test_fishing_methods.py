import pytest


METHODS_URL = "/api/v1/fishingMethods"
TECHNIQUES_URL = "/api/v1/fishingTechniques"


@pytest.fixture
async def created_method(auth_client):
    response = await auth_client.post(
        METHODS_URL,
        json={
            "title": "Spinning",
            "content": "Metoda połowu na sztuczne przynęty.",
            "language": "pl",
        },
    )

    assert response.status_code == 201, response.text

    return response.json()


@pytest.fixture(params=["method", "technique"])
async def fishing_item(request, auth_client, created_method):
    if request.param == "method":
        return METHODS_URL, created_method

    response = await auth_client.post(
        TECHNIQUES_URL,
        json={
            "title": "Jigowanie",
            "content": "Technika prowadzenia sztucznej przynęty.",
            "language": "pl",
            "fishingMethodId": created_method["id"],
        },
    )

    assert response.status_code == 201, response.text

    return TECHNIQUES_URL, response.json()


@pytest.mark.asyncio
async def test_create_fishing_item(
    fishing_item, created_method
):
    url, item = fishing_item

    assert item["id"] > 0
    assert item["language"] == "pl"
    assert item["isPublished"] is False

    if url == METHODS_URL:
        assert item["title"] == "Spinning"
    else:
        assert item["title"] == "Jigowanie"
        assert item["fishingMethodId"] == created_method["id"]


@pytest.mark.asyncio
async def test_get_fishing_item(auth_client, fishing_item):
    url, item = fishing_item

    response = await auth_client.get(
        f"{url}/admin/{item['id']}",
        params={"language": "pl"},
    )

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == item["id"]
    assert data["title"] == item["title"]
    assert data["content"] == item["content"]


@pytest.mark.asyncio
async def test_update_fishing_item(auth_client, fishing_item):
    url, item = fishing_item

    response = await auth_client.put(
        f"{url}/{item['id']}",
        json={
            "title": "Zmieniony tytuł",
            "content": "Zaktualizowana treść testowa.",
            "language": "pl",
        },
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["title"] == "Zmieniony tytuł"
    assert data["content"] == "Zaktualizowana treść testowa."


@pytest.mark.asyncio
async def test_publish_fishing_item(auth_client, fishing_item):
    url, item = fishing_item

    before = await auth_client.get(
        f"{url}/{item['id']}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert before.status_code == 404

    response = await auth_client.patch(
        f"{url}/{item['id']}/publication",
        params={"language": "pl"},
    )

    assert response.status_code == 204

    after = await auth_client.get(
        f"{url}/{item['id']}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert after.status_code == 200
    assert after.json()["isPublished"] is True


@pytest.mark.asyncio
async def test_delete_fishing_item(auth_client, fishing_item):
    url, item = fishing_item

    response = await auth_client.delete(
        f"{url}/{item['id']}",
    )

    assert response.status_code == 204

    check_response = await auth_client.get(
        f"{url}/admin/{item['id']}",
        params={"language": "pl"},
    )

    assert check_response.status_code == 404