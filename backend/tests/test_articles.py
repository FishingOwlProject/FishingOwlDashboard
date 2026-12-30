import pytest


URL = "/api/v1/articles"


def create_content(text):
    return {
        "type": "doc",
        "content": [
            {
                "type": "paragraph",
                "content": [
                    {
                        "type": "text",
                        "text": text,
                    }
                ],
            }
        ],
    }


@pytest.fixture
async def created_article(auth_client):
    response = await auth_client.post(
        URL,
        json={
            "title": "Podstawy wędkarstwa",
            "language": "pl",
            "content": create_content(
                "Przykładowa treść artykułu."
            ),
            "isPublished": False,
            "tags": ["wędkarstwo", "poradnik"],
        },
    )

    assert response.status_code == 200, response.text

    return response.json()


@pytest.mark.asyncio
async def test_create_article(created_article):
    assert created_article["id"] > 0
    assert created_article["title"] == "Podstawy wędkarstwa"
    assert created_article["language"] == "pl"
    assert created_article["isPublished"] is False
    assert created_article["content"]["type"] == "doc"

    tags = {
        tag["name"]
        for tag in created_article["articleTags"]
    }

    assert tags == {"wędkarstwo", "poradnik"}


@pytest.mark.asyncio
async def test_get_article_tags(auth_client, created_article):
    response = await auth_client.get(
        "/api/v1/articleTags",
        params={"language": "pl"},
    )

    assert response.status_code == 200, response.text

    tags = {
        tag["name"]
        for tag in response.json()
    }

    assert "wędkarstwo" in tags
    assert "poradnik" in tags


@pytest.mark.asyncio
async def test_update_article(auth_client, created_article):
    article_id = created_article["id"]

    new_content = create_content(
        "Zaktualizowana treść artykułu."
    )

    response = await auth_client.put(
        f"{URL}/{article_id}",
        json={
            "title": "Nowy tytuł artykułu",
            "language": "pl",
            "content": new_content,
            "tags": ["spinning"],
        },
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["title"] == "Nowy tytuł artykułu"
    assert data["content"] == new_content

    tags = {
        tag["name"]
        for tag in data["articleTags"]
    }

    assert tags == {"spinning"}


@pytest.mark.asyncio
async def test_publish_article(auth_client, created_article):
    article_id = created_article["id"]

    response = await auth_client.patch(
        f"{URL}/{article_id}/publication",
    )

    assert response.status_code == 200, response.text
    assert response.json()["isPublished"] is True

    public_response = await auth_client.get(
        f"{URL}/{article_id}",
        params={
            "language": "pl",
            "publicationStatus": "published",
        },
        headers={"Authorization": ""},
    )

    assert public_response.status_code == 200
    assert public_response.json()["id"] == article_id


@pytest.mark.asyncio
async def test_delete_article(auth_client, created_article):
    article_id = created_article["id"]

    response = await auth_client.delete(
        f"{URL}/{article_id}",
    )

    assert response.status_code == 204

    second_delete = await auth_client.delete(
        f"{URL}/{article_id}",
    )

    assert second_delete.status_code == 404