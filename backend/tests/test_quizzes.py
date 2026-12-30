import pytest


URL = "/api/v1/education-materials"


@pytest.fixture
def quiz_data():
    return {
        "title_pl": "Znajomość ryb",
        "description_pl": "Podstawowy quiz o rybach.",
        "title_en": "Fish knowledge",
        "description_en": "Basic quiz about fish.",
        "levels": ["beginner"],
        "passing_score": 60,
        "questions": [
            {
                "content_pl": "Która ryba jest drapieżnikiem?",
                "content_en": "Which fish is a predator?",
                "options": [
                    {
                        "content_pl": "Szczupak",
                        "content_en": "Pike",
                        "is_correct": True,
                    },
                    {
                        "content_pl": "Karp",
                        "content_en": "Carp",
                        "is_correct": False,
                    },
                ],
            }
        ],
    }


@pytest.fixture
async def created_quiz(auth_client, quiz_data):
    response = await auth_client.post(
        f"{URL}/quiz",
        json=quiz_data,
    )

    assert response.status_code == 201, response.text

    return response.json()


@pytest.mark.asyncio
async def test_create_quiz(created_quiz):
    assert created_quiz["id"] > 0
    assert created_quiz["type"] == "quiz"
    assert created_quiz["title"] == "Znajomość ryb"
    assert "beginner" in created_quiz["levels"]


@pytest.mark.asyncio
async def test_get_quiz(auth_client, created_quiz):
    quiz_id = created_quiz["id"]

    response = await auth_client.get(
        f"{URL}/admin/quizzes/{quiz_id}",
    )

    assert response.status_code == 200, response.text

    data = response.json()

    assert data["id"] == quiz_id
    assert data["title_pl"] == "Znajomość ryb"
    assert data["title_en"] == "Fish knowledge"
    assert data["passing_score"] == 60
    assert len(data["questions"]) == 1

    options = data["questions"][0]["options"]

    assert len(options) == 2
    assert options[0]["is_correct"] is True
    assert options[1]["is_correct"] is False


@pytest.mark.asyncio
async def test_update_quiz(
    auth_client, created_quiz, quiz_data
):
    quiz_id = created_quiz["id"]

    quiz_data["title_pl"] = "Zaawansowany quiz"
    quiz_data["passing_score"] = 80
    quiz_data["levels"] = ["advanced"]

    response = await auth_client.put(
        f"{URL}/{quiz_id}/quiz",
        json=quiz_data,
    )

    assert response.status_code == 200, response.text

    updated = await auth_client.get(
        f"{URL}/admin/quizzes/{quiz_id}",
    )

    assert updated.status_code == 200

    data = updated.json()

    assert data["title_pl"] == "Zaawansowany quiz"
    assert data["passing_score"] == 80
    assert "advanced" in data["levels"]


@pytest.mark.asyncio
async def test_quiz_without_correct_answer(
    auth_client, quiz_data
):
    quiz_data["questions"][0]["options"][0]["is_correct"] = False

    response = await auth_client.post(
        f"{URL}/quiz",
        json=quiz_data,
    )

    assert response.status_code == 422, response.text


@pytest.mark.asyncio
async def test_delete_quiz(auth_client, created_quiz):
    quiz_id = created_quiz["id"]

    response = await auth_client.delete(
        f"{URL}/{quiz_id}",
    )

    assert response.status_code == 200, response.text

    check_response = await auth_client.get(
        f"{URL}/admin/quizzes/{quiz_id}",
    )

    assert check_response.status_code == 404