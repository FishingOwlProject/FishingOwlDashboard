import json
import pytest

from io import BytesIO
from PIL import Image


@pytest.fixture
def fish_data():
    return {
        "latinName": "Cyprinus carpio",
        "name": "Karp",
        "family": "Karpiowate",
        "habitatType": "Wody słodkie",
        "description": "Ryba słodkowodna z rodziny karpiowatych.",
        "language": "pl",
        "isInvasive": False,
        "isPublished": False,
        "minProtectionLength": 30,
        "maxProtectionLength": 70,
    }


@pytest.fixture
def fish_image():
    image = Image.new(
        "RGB",
        (100, 100),
        color="green",
    )

    buffer = BytesIO()
    image.save(buffer, format="PNG")

    return (
        "test_fish.png",
        buffer.getvalue(),
        "image/png",
    )

@pytest.fixture
async def created_fish(auth_client, fish_data, fish_image):
    response = await auth_client.post(
        "/api/v1/fish",
        data={
            "fish": json.dumps(fish_data),
        },
        files={
            "image": fish_image,
        },
    )

    assert response.status_code == 201, response.text

    return response.json()

@pytest.mark.asyncio
async def test_create_fish(created_fish):
    assert created_fish["id"] > 0
    assert created_fish["name"] == "Karp"
    assert created_fish["latinName"] == "Cyprinus carpio"
    assert created_fish["language"] == "pl"
    assert created_fish["isPublished"] is False
    assert created_fish["image"]

@pytest.mark.asyncio
async def test_get_created_fish(auth_client, created_fish):
    fish_id = created_fish["id"]

    response = await auth_client.get(
        f"/api/v1/fish/admin/{fish_id}",
        params={"language": "pl"},
    )

    assert response.status_code == 200
    assert response.json()["id"] == fish_id
    assert response.json()["name"] == "Karp"

@pytest.mark.asyncio
async def test_update_fish(
    auth_client, created_fish, fish_data
):
    fish_id = created_fish["id"]

    fish_data["name"] = "Karp testowy"
    fish_data["description"] = "Zaktualizowany opis ryby."

    response = await auth_client.put(
        f"/api/v1/fish/{fish_id}",
        data={
            "fish": json.dumps(fish_data),
        },
    )

    assert response.status_code == 200, response.text

    updated = response.json()

    assert updated["name"] == "Karp testowy"
    assert updated["description"] == "Zaktualizowany opis ryby."
    assert updated["image"] == created_fish["image"]

    saved = await auth_client.get(
        f"/api/v1/fish/admin/{fish_id}",
        params={"language": "pl"},
    )

    assert saved.status_code == 200
    assert saved.json()["name"] == "Karp testowy"

@pytest.mark.asyncio
async def test_delete_fish(auth_client, created_fish):
    fish_id = created_fish["id"]

    response = await auth_client.delete(
        f"/api/v1/fish/{fish_id}",
    )

    assert response.status_code == 204

    check_response = await auth_client.get(
        f"/api/v1/fish/admin/{fish_id}",
        params={"language": "pl"},
    )

    assert check_response.status_code == 404

@pytest.mark.asyncio
async def test_unpublished_fish_not_visible(
    client, created_fish
):
    fish_id = created_fish["id"]

    response = await client.get(
        f"/api/v1/fish/{fish_id}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert response.status_code == 404

@pytest.mark.asyncio
async def test_publish_fish(auth_client, created_fish):
    fish_id = created_fish["id"]

    response = await auth_client.patch(
        f"/api/v1/fish/{fish_id}/togglePublication",
        params={"language": "pl"},
    )

    assert response.status_code == 204

    public_response = await auth_client.get(
        f"/api/v1/fish/{fish_id}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert public_response.status_code == 200
    assert public_response.json()["isPublished"] is True

@pytest.mark.asyncio
async def test_unpublish_fish(auth_client, created_fish):
    fish_id = created_fish["id"]

    url = f"/api/v1/fish/{fish_id}/togglePublication"

    publish = await auth_client.patch(
        url,
        params={"language": "pl"},
    )

    assert publish.status_code == 204

    unpublish = await auth_client.patch(
        url,
        params={"language": "pl"},
    )

    assert unpublish.status_code == 204

    response = await auth_client.get(
        f"/api/v1/fish/{fish_id}",
        params={"language": "pl"},
        headers={"Authorization": ""},
    )

    assert response.status_code == 404

@pytest.mark.asyncio
async def test_add_fish_translation(auth_client, created_fish):
    fish_id = created_fish["id"]

    response = await auth_client.post(
        f"/api/v1/fish/{fish_id}/fishTranslation",
        json={
            "language": "en",
            "name": "Carp",
            "family": "Cyprinidae",
            "habitatType": "Freshwater",
            "description": "A freshwater fish.",
        },
    )

    assert response.status_code == 201, response.text

    data = response.json()

    assert data["id"] == fish_id
    assert data["language"] == "en"
    assert data["name"] == "Carp"
    assert data["isPublished"] is False

    polish = await auth_client.get(
        f"/api/v1/fish/admin/{fish_id}",
        params={"language": "pl"},
    )

    assert polish.status_code == 200
    assert polish.json()["name"] == "Karp"

@pytest.mark.asyncio
async def test_duplicate_fish_translation(
    auth_client, created_fish
):
    fish_id = created_fish["id"]

    response = await auth_client.post(
        f"/api/v1/fish/{fish_id}/fishTranslation",
        json={
            "language": "pl",
            "name": "Inny karp",
            "family": "Karpiowate",
            "habitatType": "Wody słodkie",
            "description": "Przykładowy opis ryby.",
        },
    )

    assert response.status_code == 409

@pytest.mark.asyncio
async def test_duplicate_latin_name(
    auth_client, created_fish, fish_data, fish_image
):
    fish_data["name"] = "Inna ryba"
    fish_data["latinName"] = "CYPRINUS CARPIO"

    response = await auth_client.post(
        "/api/v1/fish",
        data={"fish": json.dumps(fish_data)},
        files={"image": fish_image},
    )

    assert response.status_code == 409

@pytest.mark.asyncio
async def test_duplicate_fish_name(
    auth_client, created_fish, fish_data, fish_image
):
    fish_data["latinName"] = "Testus piscis"
    fish_data["name"] = "Karp"

    response = await auth_client.post(
        "/api/v1/fish",
        data={"fish": json.dumps(fish_data)},
        files={"image": fish_image},
    )

    assert response.status_code == 409

@pytest.mark.parametrize(
    "minimum, maximum",
    [
        (80, 30),
        (-10, 50),
        (30, 1500),
    ],
)
@pytest.mark.asyncio
async def test_invalid_protection_length(
    auth_client,
    fish_data,
    fish_image,
    minimum,
    maximum,
):
    fish_data["minProtectionLength"] = minimum
    fish_data["maxProtectionLength"] = maximum

    response = await auth_client.post(
        "/api/v1/fish",
        data={"fish": json.dumps(fish_data)},
        files={"image": fish_image},
    )

    assert response.status_code == 400

@pytest.mark.asyncio
async def test_create_fish_without_image(
    auth_client, fish_data
):
    response = await auth_client.post(
        "/api/v1/fish",
        data={"fish": json.dumps(fish_data)},
    )

    assert response.status_code == 400

@pytest.mark.asyncio
async def test_create_fish_invalid_image(
    auth_client, fish_data
):
    invalid_image = (
        "fish.png",
        b"This is not a valid image",
        "image/png",
    )

    response = await auth_client.post(
        "/api/v1/fish",
        data={"fish": json.dumps(fish_data)},
        files={"image": invalid_image},
    )

    assert response.status_code == 400

