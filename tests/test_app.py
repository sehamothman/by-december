import pytest

from app import create_app

BOARD = {"goals": "Learn to swim", "title": "2027", "theme": "sticker", "size": "poster",
         "seed": 7, "pick": {}, "done": {"Learn to swim": True}}


@pytest.fixture
def client(tmp_path):
    return create_app(tmp_path / "test.db").test_client()


def test_home_page_loads(client):
    assert b"By December" in client.get("/").data


def test_board_can_be_shared_and_opened(client):
    created = client.post("/api/boards", json=BOARD)
    assert created.status_code == 201
    assert client.get(f"/api/boards/{created.json['id']}").json == BOARD


@pytest.mark.parametrize("change", [
    {"goals": ""}, {"goals": "x" * 1501}, {"title": 5}, {"theme": "nope"}, {"theme": []},
    {"seed": True}, {"pick": []},
])
def test_bad_boards_are_refused(client, change):
    assert client.post("/api/boards", json={**BOARD, **change}).status_code == 400


def test_unknown_board_is_404(client):
    assert client.get("/api/boards/missing").status_code == 404
