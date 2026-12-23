from typing import Literal
from pydantic import BaseModel


class ProtectedCatchReorder(BaseModel):
  direction: Literal["up", "down"]