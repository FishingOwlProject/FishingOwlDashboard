import pytest

from io import BytesIO
from PIL import Image


URL = "/api/v1/education-materials"


@pytest.fixture
def material_data():
    return {
        "title_pl": "Podstawy wędkarstwa",
        "description_pl": "Poradnik dla początkujących.",
        "title_en": "Fishing basics",
        "description_en": "A guide for beginners.",
        "level": "beginner",
    }


@pytest.fixture
def pdf_file():
    buffer = BytesIO()

    image = Image.new(
        "RGB",
        (100, 100),
        color="white",
    )

    image.save(buffer, format="PDF")

    return (
        "test_material.pdf",
        buffer.getvalue(),
        "application/pdf",
    )


@pytest.fixture
async def created_material(
    auth_client, material_data, pdf_file
):
    response = await auth_client.post(
        URL,
        data=material_data,
        files={"file": pdf_file},
    )

    assert response.status_code == 201, response.text

    return response.json()


@pytest.mark.asyncio
async def test_create_material(created_material):
    assert created_material["id"] > 0
    assert created_material["type"] == "pdf"
    assert created_material["file_url"].endswith(".pdf")


@pytest.mark.asyncio
async def test_get_material(auth_client, created_material):
    material_id = created_material["id"]

    response = await auth_client.get(
        f"{URL}/admin/materials/{material_id}",
        params={"language": "pl"},
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["id"] == material_id
    assert data["title"] == "Podstawy wędkarstwa"
    assert data["type"] == "pdf"
    assert data["is_published"] is False


@pytest.mark.asyncio
async def test_update_material(
    auth_client, created_material, material_data
):
    material_id = created_material["id"]

    material_data["title_pl"] = "Zmieniony poradnik"
    material_data["level"] = "advanced"

    response = await auth_client.put(
        f"{URL}/{material_id}",
        data=material_data,
    )

    assert response.status_code == 200, response.text

    updated = await auth_client.get(
        f"{URL}/admin/materials/{material_id}",
        params={"language": "pl"},
    )

    assert updated.status_code == 200

    data = updated.json()

    assert data["title"] == "Zmieniony poradnik"
    assert "advanced" in data["levels"]
    assert data["file_url"] == created_material["file_url"]


@pytest.mark.asyncio
async def test_publish_material(auth_client, created_material):
    material_id = created_material["id"]

    response = await auth_client.patch(
        f"{URL}/{material_id}/publication",
        json={"is_published": True},
    )

    assert response.status_code == 200, response.text
    assert response.json()["is_published"] is True

    published = await auth_client.get(
        f"{URL}/admin/materials/{material_id}",
        params={"language": "pl"},
    )

    assert published.status_code == 200
    assert published.json()["is_published"] is True


@pytest.mark.asyncio
async def test_delete_material(
    auth_client, created_material, tmp_path
):
    material_id = created_material["id"]

    file_path = tmp_path / created_material["file_url"].lstrip("/")

    assert file_path.is_file()

    response = await auth_client.delete(
        f"{URL}/{material_id}",
    )

    assert response.status_code == 200, response.text
    assert not file_path.exists()

    check_response = await auth_client.get(
        f"{URL}/admin/materials/{material_id}",
        params={"language": "pl"},
    )

    assert check_response.status_code == 404